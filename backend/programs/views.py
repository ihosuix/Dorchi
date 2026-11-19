from django.db.models import ProtectedError, Q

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

    ProgramRegistrationCreateSerializer,

    AdminProgramRegistrationSerializer,

    AdminRegistrationProgramSerializer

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

        queryset = Program.objects.filter(
            status='approved'
        ).order_by('-created_at')

        search = self.request.query_params.get('search', '').strip()

        if search:
            queryset = queryset.filter(
                title__icontains=search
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





# فهرست ثبت‌نام‌ها برای پنل مدیریت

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

        registration_status = self.request.query_params.get('status', '')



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





# آمار کلی ثبت‌نام‌ها برای پنل مدیریت

class AdminRegistrationStatsView(APIView):

    permission_classes = [IsAdminUser]



    def get(self, request):

        registrations = ProgramRegistration.objects.all()



        data = {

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

        }



        return Response(data)





# فهرست دوره‌ها و رویدادها برای انتخاب در گزارش

class AdminRegistrationProgramListView(generics.ListAPIView):

    serializer_class = AdminRegistrationProgramSerializer

    permission_classes = [IsAdminUser]



    def get_queryset(self):

        queryset = Program.objects.select_related(

            'organizer'

        ).all().order_by('-created_at')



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





# گزارش اختصاصی یک دوره یا رویداد

class AdminProgramRegistrationReportView(APIView):

    permission_classes = [IsAdminUser]



    def get(self, request, program_id):

        try:

            program = Program.objects.select_related(

                'organizer'

            ).get(pk=program_id)

        except Program.DoesNotExist:

            raise NotFound('دوره یا رویداد موردنظر پیدا نشد.')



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

            'program': AdminRegistrationProgramSerializer(program).data,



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
