
from django.db.models import ProtectedError
from django.db import transaction
from django.utils import timezone

from rest_framework import generics, status
from rest_framework.permissions import (
    IsAuthenticated,
    AllowAny,
    IsAdminUser
)
from rest_framework.exceptions import (
    PermissionDenied,
    ValidationError,
    NotFound
)
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Program, Category, ProgramRegistration

from .serializers import (
    ProgramSerializer,
    CategorySerializer,
    ProgramRegistrationSerializer,
    ProgramRegistrationCreateSerializer
)

from notifications.models import Notification


class CategoryListView(generics.ListAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [AllowAny]


# مدیریت دسته‌بندی‌ها توسط مدیر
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
                    "detail": "این دسته‌بندی در برنامه‌های ثبت‌شده استفاده شده و قابل حذف نیست."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        return Response(status=status.HTTP_204_NO_CONTENT)


class ProgramListView(generics.ListAPIView):
    serializer_class = ProgramSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        return Program.objects.filter(
            status='approved'
        ).order_by('-created_at')


class ProgramCreateView(generics.CreateAPIView):
    serializer_class = ProgramSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        profile = getattr(self.request.user, 'profile', None)

        if not profile or profile.user_type != 'organizer':
            raise PermissionDenied(
                'فقط برگزارکنندگان تأییدشده می‌توانند برنامه ثبت کنند.'
            )

        program = serializer.save(organizer=self.request.user)

        Notification.objects.create(
            title='برنامه شما ثبت شد',
            message='دوره یا رویداد شما با موفقیت ثبت شد و در انتظار بررسی مدیریت است.',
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
            raise PermissionDenied('وضعیت ارسالی معتبر نیست.')

        program = self.get_object()
        previous_status = program.status

        program = serializer.save(status=status_value)

        if previous_status == status_value:
            return

        if status_value == 'approved':
            Notification.objects.create(
                title='برنامه شما تأیید شد',
                message=f'برنامه «{program.title}» توسط مدیریت تأیید شد و اکنون در سایت قابل مشاهده است.',
                category='program',
                recipient=program.organizer,
                created_by=self.request.user
            )

        elif status_value == 'rejected':
            Notification.objects.create(
                title='برنامه شما رد شد',
                message=f'برنامه «{program.title}» توسط مدیریت تأیید نشد. برای اطلاعات بیشتر می‌توانید با مدیریت تماس بگیرید.',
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
                message=f'برنامه «{program_title}» توسط مدیریت از سایت حذف شد.',
                category='program',
                recipient=organizer,
                created_by=self.request.user
            )


# ثبت‌نام کاربر در دوره یا رویداد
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
                raise NotFound('برنامه موردنظر پیدا نشد.')

            # جلوگیری از ثبت‌نام برگزارکننده در برنامه خودش
            if program.organizer_id == request.user.id:
                raise PermissionDenied(
                    'شما نمی‌توانید در برنامه‌ای که خودتان برگزار کرده‌اید ثبت‌نام کنید.'
                )

            if program.status != 'approved':
                raise ValidationError(
                    {'detail': 'این برنامه در حال حاضر قابل ثبت‌نام نیست.'}
                )

            if today < program.registration_start:
                raise ValidationError(
                    {'detail': 'مهلت ثبت‌نام این برنامه هنوز شروع نشده است.'}
                )

            if today > program.registration_end:
                raise ValidationError(
                    {'detail': 'مهلت ثبت‌نام این برنامه به پایان رسیده است.'}
                )

            registration = ProgramRegistration.objects.filter(
                program=program,
                user=request.user
            ).first()

            if registration and registration.status == 'registered':
                raise ValidationError(
                    {'detail': 'شما قبلاً در این برنامه ثبت‌نام کرده‌اید.'}
                )

            registered_count = ProgramRegistration.objects.filter(
                program=program,
                status='registered'
            ).count()

            if registered_count >= program.capacity:
                raise ValidationError(
                    {'detail': 'ظرفیت این برنامه تکمیل شده است.'}
                )

            if registration:
                registration.full_name = registration_data['full_name']
                registration.phone = registration_data['phone']
                registration.email = registration_data.get('email', '')
                registration.description = registration_data.get(
                    'description',
                    ''
                )
                registration.status = 'registered'
                registration.save()

            else:
                registration = ProgramRegistration.objects.create(
                    program=program,
                    user=request.user,
                    **registration_data
                )

        output_serializer = ProgramRegistrationSerializer(registration)

        return Response(
            {
                'detail': 'ثبت‌نام شما با موفقیت انجام شد.',
                'registration': output_serializer.data
            },
            status=status.HTTP_201_CREATED
        )


# مشاهده ثبت‌نام‌های کاربر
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


# لغو ثبت‌نام
class ProgramRegistrationCancelView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, pk):

        with transaction.atomic():

            try:
                registration = ProgramRegistration.objects.select_for_update().select_related(
                    'program'
                ).get(
                    pk=pk,
                    user=request.user
                )
            except ProgramRegistration.DoesNotExist:
                raise NotFound('ثبت‌نام موردنظر پیدا نشد.')

            if registration.status == 'cancelled':
                raise ValidationError(
                    {'detail': 'این ثبت‌نام قبلاً لغو شده است.'}
                )

            if timezone.localdate() >= registration.program.start_date:
                raise ValidationError(
                    {'detail': 'امکان لغو ثبت‌نام پس از شروع برنامه وجود ندارد.'}
                )

            registration.status = 'cancelled'
            registration.save(update_fields=['status'])

        return Response(
            {'detail': 'ثبت‌نام شما با موفقیت لغو شد.'},
            status=status.HTTP_200_OK
        )
