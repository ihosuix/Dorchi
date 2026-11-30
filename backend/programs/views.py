
from django.contrib.auth import get_user_model
from django.db import transaction, IntegrityError
from django.db.models import ProtectedError, Q
from django.utils import timezone

from rest_framework import generics, status
from rest_framework.permissions import (
    IsAuthenticated,
    AllowAny,
    IsAdminUser,
)
from rest_framework.exceptions import (
    PermissionDenied,
    ValidationError,
    NotFound,
)
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import (
    Program,
    Category,
    ProgramRegistration,
    ProgramEditRequest,
)
from .serializers import (
    ProgramSerializer,
    CategorySerializer,
    ProgramRegistrationSerializer,
    ProgramRegistrationCreateSerializer,
    AdminProgramRegistrationSerializer,
    AdminRegistrationProgramSerializer,
    ProgramEditRequestCreateSerializer,
    ProgramEditRequestSerializer,
)
from notifications.models import Notification


# ==========================================
# Categories
# ==========================================

class CategoryListView(generics.ListAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [AllowAny]


class AdminCategoryListCreateView(generics.ListCreateAPIView):
    queryset = Category.objects.all().order_by('name')
    serializer_class = CategorySerializer
    permission_classes = [IsAdminUser]


class AdminCategoryDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [IsAdminUser]

    def destroy(self, request, *args, **kwargs):
        instance = self.get_object()

        try:
            self.perform_destroy(instance)
        except ProtectedError:
            return Response(
                {
                    'detail': (
                        'این دسته‌بندی در برنامه‌های ثبت‌شده '
                        'استفاده شده و قابل حذف نیست.'
                    )
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        return Response(status=status.HTTP_204_NO_CONTENT)


# ==========================================
# Programs
# ==========================================


class ProgramListView(generics.ListAPIView):
    serializer_class = ProgramSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = Program.objects.filter(
            status='approved'
        ).select_related(
            'category',
            'organizer'
        ).order_by('-created_at')

        program_type = self.request.query_params.get(
            'type', ''
        ).strip()

        if program_type in ['course', 'event']:
            queryset = queryset.filter(
                type=program_type
            )

        search = self.request.query_params.get(
            'search', ''
        ).strip()

        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) |
                Q(category__name__icontains=search)
            )

        return queryset


class ProgramCreateView(generics.CreateAPIView):
    serializer_class = ProgramSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        profile = getattr(self.request.user, 'profile', None)

        if not profile or profile.user_type != 'organizer':
            raise PermissionDenied(
                'فقط برگزارکنندگان تأییدشده می‌توانند برنامه ثبت کنند.'
            )

        program = serializer.save(
            organizer=self.request.user
        )

        Notification.objects.create(
            title='برنامه شما ثبت شد',
            message=(
                'دوره یا رویداد شما با موفقیت ثبت شد '
                'و در انتظار بررسی مدیریت است.'
            ),
            category='program',
            recipient=program.organizer,
            created_by=self.request.user
        )


class MyProgramsView(generics.ListAPIView):
    serializer_class = ProgramSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Program.objects.filter(
            organizer=self.request.user
        ).order_by('-created_at')


# ==========================================
# Admin Programs
# ==========================================

class AdminProgramListView(generics.ListAPIView):
    serializer_class = ProgramSerializer
    permission_classes = [IsAdminUser]

    def get_queryset(self):
        return Program.objects.all().order_by('-created_at')


class AdminProgramDecisionView(generics.UpdateAPIView):
    queryset = Program.objects.all()
    serializer_class = ProgramSerializer
    permission_classes = [IsAdminUser]
    http_method_names = ['patch']

    def perform_update(self, serializer):
        status_value = self.request.data.get('status')

        if status_value not in ['approved', 'rejected']:
            raise PermissionDenied(
                'وضعیت ارسالی معتبر نیست.'
            )

        program = self.get_object()
        previous_status = program.status

        program = serializer.save(status=status_value)

        if previous_status == status_value:
            return

        if status_value == 'approved':
            Notification.objects.create(
                title='برنامه شما تأیید شد',
                message=(
                    f'برنامه «{program.title}» توسط مدیریت '
                    'تأیید شد و اکنون در سایت قابل مشاهده است.'
                ),
                category='program',
                recipient=program.organizer,
                created_by=self.request.user
            )

        elif status_value == 'rejected':
            Notification.objects.create(
                title='برنامه شما رد شد',
                message=(
                    f'برنامه «{program.title}» توسط مدیریت '
                    'تأیید نشد. برای اطلاعات بیشتر می‌توانید '
                    'با مدیریت تماس بگیرید.'
                ),
                category='program',
                recipient=program.organizer,
                created_by=self.request.user
            )


class AdminProgramDeleteView(generics.DestroyAPIView):
    queryset = Program.objects.all()
    permission_classes = [IsAdminUser]

    def perform_destroy(self, instance):
        organizer = instance.organizer
        program_title = instance.title

        with transaction.atomic():
            instance.delete()

            Notification.objects.create(
                title='دوره یا رویداد شما حذف شد',
                message=(
                    f'برنامه «{program_title}» '
                    'توسط مدیریت از سایت حذف شد.'
                ),
                category='program',
                recipient=organizer,
                created_by=self.request.user
            )


# ==========================================
# User Registrations
# ==========================================

class ProgramRegistrationCreateView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, program_id):
        input_serializer = ProgramRegistrationCreateSerializer(
            data=request.data
        )

        input_serializer.is_valid(raise_exception=True)
        registration_data = input_serializer.validated_data

        today = timezone.localdate()

        with transaction.atomic():
            try:
                program = Program.objects.select_for_update().get(
                    pk=program_id
                )
            except Program.DoesNotExist:
                raise NotFound(
                    'برنامه موردنظر پیدا نشد.'
                )

            if program.organizer_id == request.user.id:
                raise PermissionDenied(
                    'شما نمی‌توانید در برنامه‌ای که '
                    'خودتان برگزار کرده‌اید ثبت‌نام کنید.'
                )

            if program.status != 'approved':
                raise ValidationError({
                    'detail': 'این برنامه در حال حاضر قابل ثبت‌نام نیست.'
                })

            if today < program.registration_start:
                raise ValidationError({
                    'detail': 'مهلت ثبت‌نام این برنامه هنوز شروع نشده است.'
                })

            if today > program.registration_end:
                raise ValidationError({
                    'detail': 'مهلت ثبت‌نام این برنامه به پایان رسیده است.'
                })

            registration = ProgramRegistration.objects.filter(
                program=program,
                user=request.user
            ).first()

            if registration and registration.status == 'registered':
                raise ValidationError({
                    'detail': 'شما قبلاً در این برنامه ثبت‌نام کرده‌اید.'
                })

            registered_count = ProgramRegistration.objects.filter(
                program=program,
                status='registered'
            ).count()

            if registered_count >= program.capacity:
                raise ValidationError({
                    'detail': 'ظرفیت این برنامه تکمیل شده است.'
                })

            if registration:
                registration.full_name = registration_data['full_name']
                registration.phone = registration_data['phone']
                registration.email = registration_data.get('email', '')
                registration.description = registration_data.get(
                    'description', ''
                )
                registration.status = 'registered'
                registration.save()
            else:
                registration = ProgramRegistration.objects.create(
                    program=program,
                    user=request.user,
                    **registration_data
                )

        return Response(
            {
                'detail': 'ثبت‌نام شما با موفقیت انجام شد.',
                'registration': ProgramRegistrationSerializer(
                    registration
                ).data
            },
            status=status.HTTP_201_CREATED
        )


class MyRegistrationsView(generics.ListAPIView):
    serializer_class = ProgramRegistrationSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return ProgramRegistration.objects.filter(
            user=self.request.user
        ).select_related(
            'program',
            'program__category'
        ).order_by('-created_at')


class ProgramRegistrationCancelView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, pk):
        with transaction.atomic():
            try:
                registration = (
                    ProgramRegistration.objects
                    .select_for_update()
                    .select_related('program')
                    .get(
                        pk=pk,
                        user=request.user
                    )
                )
            except ProgramRegistration.DoesNotExist:
                raise NotFound(
                    'ثبت‌نام موردنظر پیدا نشد.'
                )

            if registration.status == 'cancelled':
                raise ValidationError({
                    'detail': 'این ثبت‌نام قبلاً لغو شده است.'
                })

            if timezone.localdate() >= registration.program.start_date:
                raise ValidationError({
                    'detail': (
                        'امکان لغو ثبت‌نام پس از شروع '
                        'برنامه وجود ندارد.'
                    )
                })

            registration.status = 'cancelled'
            registration.save(update_fields=['status'])

        return Response({
            'detail': 'ثبت‌نام شما با موفقیت لغو شد.'
        })


# ==========================================
# Admin Registrations
# ==========================================

class AdminRegistrationListView(generics.ListAPIView):
    serializer_class = AdminProgramRegistrationSerializer
    permission_classes = [IsAdminUser]

    def get_queryset(self):
        queryset = ProgramRegistration.objects.select_related(
            'user',
            'program',
            'program__organizer'
        ).order_by('-created_at')

        search = self.request.query_params.get(
            'search', ''
        ).strip()

        program_type = self.request.query_params.get('type', '')
        registration_status = self.request.query_params.get(
            'status', ''
        )

        if search:
            queryset = queryset.filter(
                Q(full_name__icontains=search) |
                Q(user__username__icontains=search) |
                Q(user__first_name__icontains=search) |
                Q(user__last_name__icontains=search) |
                Q(program__title__icontains=search) |
                Q(program__organizer__username__icontains=search)
            )

        if program_type in ['course', 'event']:
            queryset = queryset.filter(
                program__type=program_type
            )

        if registration_status in ['registered', 'cancelled']:
            queryset = queryset.filter(
                status=registration_status
            )

        return queryset


class AdminRegistrationStatsView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        registrations = ProgramRegistration.objects.all()

        return Response({
            'total': registrations.count(),
            'active': registrations.filter(
                status='registered'
            ).count(),
            'cancelled': registrations.filter(
                status='cancelled'
            ).count(),
            'courses': registrations.filter(
                program__type='course'
            ).count(),
            'events': registrations.filter(
                program__type='event'
            ).count(),
        })


class AdminRegistrationProgramListView(generics.ListAPIView):
    serializer_class = AdminRegistrationProgramSerializer
    permission_classes = [IsAdminUser]

    def get_queryset(self):
        queryset = Program.objects.select_related(
            'organizer'
        ).order_by('-created_at')

        search = self.request.query_params.get(
            'search', ''
        ).strip()

        program_type = self.request.query_params.get('type', '')

        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) |
                Q(organizer__username__icontains=search)
            )

        if program_type in ['course', 'event']:
            queryset = queryset.filter(type=program_type)

        return queryset


class AdminProgramRegistrationReportView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request, program_id):
        try:
            program = Program.objects.select_related(
                'organizer'
            ).get(pk=program_id)
        except Program.DoesNotExist:
            raise NotFound(
                'دوره یا رویداد موردنظر پیدا نشد.'
            )

        registrations = ProgramRegistration.objects.filter(
            program=program
        ).select_related(
            'user',
            'program',
            'program__organizer'
        ).order_by('-created_at')

        active_count = registrations.filter(
            status='registered'
        ).count()

        cancelled_count = registrations.filter(
            status='cancelled'
        ).count()

        capacity = program.capacity or 0

        remaining_capacity = max(
            capacity - active_count,
            0
        )

        return Response({
            'program': AdminRegistrationProgramSerializer(
                program
            ).data,
            'stats': {
                'capacity': capacity,
                'total': registrations.count(),
                'active': active_count,
                'cancelled': cancelled_count,
                'remaining': remaining_capacity,
            },
            'registrations': AdminProgramRegistrationSerializer(
                registrations,
                many=True
            ).data
        })


# ==========================================
# Program Edit Helpers
# ==========================================

def notify_program_edit(recipient, title, message, actor):
    Notification.objects.create(
        title=title,
        message=message,
        category='program',
        recipient=recipient,
        created_by=actor
    )


def get_editable_program_data(program):
    result = {}

    for field in ProgramEditRequestCreateSerializer.EDITABLE_FIELDS:
        value = getattr(program, field)

        if field == 'category':
            result[field] = program.category_id
        elif hasattr(value, 'isoformat'):
            result[field] = value.isoformat()
        else:
            result[field] = value

    return result


def get_actual_changes(program, changes):
    current_data = get_editable_program_data(program)

    return {
        field: value
        for field, value in changes.items()
        if current_data.get(field) != value
    }


def validate_program_edit(program, changes):
    serializer = ProgramEditRequestCreateSerializer(
        data={'changes': changes},
        context={'program': program}
    )

    serializer.is_valid(raise_exception=True)

    return serializer.validated_data['changes']


def notify_program_edit_admins(edit_request):
    User = get_user_model()

    admins = User.objects.filter(
        is_staff=True,
        is_active=True
    )

    for admin in admins:
        notify_program_edit(
            recipient=admin,
            title='درخواست جدید ویرایش برنامه',
            message=(
                'برگزارکننده درخواست ویرایش برنامه '
                f'«{edit_request.program.title}» را ارسال کرده است.'
            ),
            actor=edit_request.organizer
        )


# ==========================================
# Organizer Edit Requests
# ==========================================

class ProgramEditRequestCreateView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, program_id):
        profile = getattr(request.user, 'profile', None)

        if not profile or profile.user_type != 'organizer':
            raise PermissionDenied(
                'فقط برگزارکنندگان تأییدشده '
                'می‌توانند درخواست ویرایش ثبت کنند.'
            )

        with transaction.atomic():
            try:
                program = Program.objects.select_for_update().get(
                    pk=program_id,
                    organizer=request.user
                )
            except Program.DoesNotExist:
                raise NotFound(
                    'برنامه موردنظر پیدا نشد یا متعلق به شما نیست.'
                )

            if program.status != 'approved':
                raise ValidationError({
                    'detail': 'فقط برنامه‌های تأییدشده قابل ویرایش هستند.'
                })

            if ProgramEditRequest.objects.filter(
                program=program,
                status='pending'
            ).exists():
                raise ValidationError({
                    'detail': (
                        'برای این برنامه یک درخواست ویرایش '
                        'در انتظار بررسی وجود دارد.'
                    )
                })

            changes = validate_program_edit(
                program,
                request.data.get('changes')
            )

            actual_changes = get_actual_changes(
                program,
                changes
            )

            if not actual_changes:
                raise ValidationError({
                    'detail': (
                        'هیچ تغییری نسبت به اطلاعات فعلی '
                        'برنامه ثبت نشده است.'
                    )
                })

            edit_request = ProgramEditRequest.objects.create(
                program=program,
                organizer=request.user,
                changes=actual_changes,
                status='pending'
            )

            notify_program_edit_admins(edit_request)

            notify_program_edit(
                recipient=request.user,
                title='درخواست ویرایش ثبت شد',
                message=(
                    f'درخواست ویرایش برنامه «{program.title}» '
                    'ثبت شد و در انتظار بررسی مدیریت است.'
                ),
                actor=request.user
            )

        return Response(
            {
                'detail': 'درخواست ویرایش با موفقیت ثبت شد.',
                'edit_request': ProgramEditRequestSerializer(
                    edit_request
                ).data
            },
            status=status.HTTP_201_CREATED
        )


class MyProgramEditRequestsView(generics.ListAPIView):
    serializer_class = ProgramEditRequestSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return ProgramEditRequest.objects.filter(
            organizer=self.request.user
        ).select_related(
            'program',
            'organizer',
            'reviewed_by'
        ).order_by('-created_at')


# ==========================================
# Admin Edit Requests
# ==========================================

class AdminProgramEditRequestListView(generics.ListAPIView):
    serializer_class = ProgramEditRequestSerializer
    permission_classes = [IsAdminUser]

    def get_queryset(self):
        queryset = ProgramEditRequest.objects.select_related(
            'program',
            'organizer',
            'reviewed_by'
        ).order_by('-created_at')

        requested_status = self.request.query_params.get(
            'status', ''
        )

        if requested_status in ['pending', 'approved', 'rejected']:
            queryset = queryset.filter(
                status=requested_status
            )

        return queryset


class AdminProgramEditDecisionView(APIView):
    permission_classes = [IsAdminUser]

    def patch(self, request, pk):
        decision = request.data.get('status')
        rejection_reason = request.data.get(
            'rejection_reason', ''
        )

        if decision not in ['approved', 'rejected']:
            raise ValidationError({
                'status': 'وضعیت باید approved یا rejected باشد.'
            })

        if not isinstance(rejection_reason, str):
            raise ValidationError({
                'rejection_reason': 'دلیل رد باید متن باشد.'
            })

        rejection_reason = rejection_reason.strip()

        if decision == 'rejected' and not rejection_reason:
            raise ValidationError({
                'rejection_reason': 'وارد کردن دلیل رد الزامی است.'
            })

        with transaction.atomic():
            try:
                program_id = ProgramEditRequest.objects.values_list(
                    'program_id',
                    flat=True
                ).get(pk=pk)
            except ProgramEditRequest.DoesNotExist:
                raise NotFound('درخواست ویرایش پیدا نشد.')

            try:
                program = Program.objects.select_for_update().get(
                    pk=program_id
                )
            except Program.DoesNotExist:
                raise NotFound('برنامه موردنظر پیدا نشد.')

            try:
                edit_request = (
                    ProgramEditRequest.objects
                    .select_for_update()
                    .select_related('organizer')
                    .get(pk=pk, program=program)
                )
            except ProgramEditRequest.DoesNotExist:
                raise NotFound('درخواست ویرایش پیدا نشد.')

            if edit_request.status != 'pending':
                raise ValidationError({
                    'detail': 'این درخواست قبلاً بررسی شده است.'
                })

            if decision == 'approved':
                if program.status != 'approved':
                    raise ValidationError({
                        'detail': (
                            'برنامه اصلی دیگر در وضعیت '
                            'تأییدشده نیست.'
                        )
                    })

                validated_changes = validate_program_edit(
                    program,
                    edit_request.changes
                )

                actual_changes = get_actual_changes(
                    program,
                    validated_changes
                )

                if not actual_changes:
                    raise ValidationError({
                        'detail': 'تغییر مؤثری برای اعمال وجود ندارد.'
                    })

                for field, value in actual_changes.items():
                    if field == 'category':
                        program.category_id = value
                    else:
                        setattr(program, field, value)

                program.save()

                edit_request.status = 'approved'
                edit_request.rejection_reason = ''

                notify_program_edit(
                    recipient=edit_request.organizer,
                    title='ویرایش برنامه تأیید شد',
                    message=(
                        f'درخواست ویرایش برنامه «{program.title}» '
                        'توسط مدیریت تأیید شد و تغییرات منتشر شدند.'
                    ),
                    actor=request.user
                )

                important_fields = {
                    'title': 'عنوان',
                    'start_date': 'تاریخ شروع',
                    'start_time': 'ساعت شروع',
                    'end_date': 'تاریخ پایان',
                    'method': 'روش برگزاری',
                    'location': 'محل برگزاری',
                    'contact': 'اطلاعات تماس',
                    'price': 'هزینه',
                }

                changed_fields = [
                    important_fields[field]
                    for field in actual_changes
                    if field in important_fields
                ]

                if changed_fields:
                    field_labels = '، '.join(changed_fields)

                    registrations = ProgramRegistration.objects.filter(
                        program=program,
                        status='registered'
                    ).select_related('user')

                    recipients = {
                        item.user_id: item.user
                        for item in registrations
                    }

                    for recipient in recipients.values():
                        notify_program_edit(
                            recipient=recipient,
                            title='اطلاعات برنامه شما تغییر کرد',
                            message=(
                                f'اطلاعات برنامه «{program.title}» '
                                'تغییر کرده است. '
                                f'موارد تغییر: {field_labels}. '
                                'لطفاً جزئیات جدید برنامه را بررسی کنید.'
                            ),
                            actor=request.user
                        )

            else:
                edit_request.status = 'rejected'
                edit_request.rejection_reason = rejection_reason

                notify_program_edit(
                    recipient=edit_request.organizer,
                    title='درخواست ویرایش رد شد',
                    message=(
                        f'درخواست ویرایش برنامه «{program.title}» '
                        f'رد شد. دلیل: {rejection_reason}'
                    ),
                    actor=request.user
                )

            edit_request.reviewed_by = request.user
            edit_request.reviewed_at = timezone.now()

            edit_request.save(
                update_fields=[
                    'status',
                    'rejection_reason',
                    'reviewed_by',
                    'reviewed_at',
                ]
            )

        return Response({
            'detail': (
                'ویرایش برنامه تأیید و اعمال شد.'
                if decision == 'approved'
                else 'درخواست ویرایش رد شد.'
            ),
            'edit_request': ProgramEditRequestSerializer(
                edit_request
            ).data
        })


# ==========================================
# Organizer Program Registrations
# ==========================================

class OrganizerProgramRegistrationsView(generics.ListAPIView):
    serializer_class = AdminProgramRegistrationSerializer
    permission_classes = [IsAuthenticated]
    pagination_class = None

    def get_queryset(self):
        user = self.request.user
        program_id = self.kwargs['program_id']

        profile = getattr(user, 'profile', None)

        if not user.is_staff and (
            not profile or profile.user_type != 'organizer'
        ):
            raise PermissionDenied(
                'فقط برگزارکنندگان تأییدشده می‌توانند '
                'ثبت‌نام‌کنندگان برنامه را مشاهده کنند.'
            )

        try:
            program = Program.objects.get(
                pk=program_id
            )
        except Program.DoesNotExist:
            raise NotFound(
                'دوره یا رویداد موردنظر پیدا نشد.'
            )

        if (
            program.organizer_id != user.id
            and not user.is_staff
        ):
            raise PermissionDenied(
                'شما اجازه مشاهده ثبت‌نام‌کنندگان '
                'این برنامه را ندارید.'
            )

        return (
            ProgramRegistration.objects
            .filter(program=program)
            .select_related(
                'user',
                'program',
                'program__organizer'
            )
            .order_by('-created_at')
        )
