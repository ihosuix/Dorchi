
from django.db.models import ProtectedError
from django.db import transaction

from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated, AllowAny, IsAdminUser
from rest_framework.exceptions import PermissionDenied
from rest_framework.response import Response

from .models import Program, Category
from .serializers import ProgramSerializer, CategorySerializer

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

        # جلوگیری از ارسال اعلان تکراری برای وضعیت یکسان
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

        # حذف برنامه و ثبت اعلان در یک تراکنش
        with transaction.atomic():
            instance.delete()

            Notification.objects.create(
                title='دوره یا رویداد شما حذف شد',
                message=f'برنامه «{program_title}» توسط مدیریت از سایت حذف شد.',
                category='program',
                recipient=organizer,
                created_by=self.request.user
            )
