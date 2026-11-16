
from django.db.models import ProtectedError

from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated, AllowAny, IsAdminUser
from rest_framework.exceptions import PermissionDenied
from rest_framework.response import Response

from .models import Program, Category
from .serializers import ProgramSerializer, CategorySerializer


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

        serializer.save(organizer=self.request.user)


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

        serializer.save(status=status_value)


class AdminProgramDeleteView(generics.DestroyAPIView):
    queryset = Program.objects.all()
    permission_classes = [IsAdminUser]
