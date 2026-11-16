from rest_framework import generics
from rest_framework.permissions import IsAuthenticated, AllowAny, IsAdminUser
from rest_framework.exceptions import PermissionDenied

from .models import Program, Category
from .serializers import ProgramSerializer, CategorySerializer



class CategoryListView(generics.ListAPIView):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [AllowAny]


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

