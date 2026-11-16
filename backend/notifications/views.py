
from django.db.models import Q

from rest_framework import generics, permissions

from .models import Notification
from .serializers import NotificationSerializer



class AdminNotificationListCreateView(generics.ListCreateAPIView):
    serializer_class = NotificationSerializer
    permission_classes = [permissions.IsAdminUser]

    def get_queryset(self):
        return Notification.objects.filter(
            recipient__isnull=True
        ).order_by('-created_at')

    def perform_create(self, serializer):
        serializer.save(
            created_by=self.request.user,
            recipient=None
        )


class UserNotificationListView(generics.ListAPIView):
    serializer_class = NotificationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        profile = getattr(user, 'profile', None)
        user_type = profile.user_type if profile else 'normal'

        return Notification.objects.filter(
            Q(recipient=user) |
            Q(recipient__isnull=True, audience__in=['all', user_type])
        ).order_by('-created_at')


class AdminNotificationDeleteView(generics.DestroyAPIView):
    queryset = Notification.objects.all()
    serializer_class = NotificationSerializer
    permission_classes = [permissions.IsAdminUser]
