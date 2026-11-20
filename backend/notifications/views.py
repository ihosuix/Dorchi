
from django.db import transaction
from django.db.models import Q, Prefetch

from rest_framework import generics, permissions, status
from rest_framework.views import APIView
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from .models import Notification, NotificationRead
from .serializers import NotificationSerializer


def visible_notifications(user):
    profile = getattr(user, 'profile', None)
    user_type = profile.user_type if profile else 'normal'

    return Notification.objects.filter(
        Q(recipient=user) |
        Q(
            recipient__isnull=True,
            audience__in=['all', user_type]
        )
    )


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

        read_records = NotificationRead.objects.filter(
            user=user
        )

        return visible_notifications(user).prefetch_related(
            Prefetch(
                'read_records',
                queryset=read_records,
                to_attr='current_user_read_records'
            )
        ).order_by('-created_at')


class AdminNotificationDeleteView(generics.DestroyAPIView):
    queryset = Notification.objects.filter(
        recipient__isnull=True
    )
    serializer_class = NotificationSerializer
    permission_classes = [permissions.IsAdminUser]


class NotificationReadView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def patch(self, request, pk):
        notification = get_object_or_404(
            visible_notifications(request.user),
            pk=pk
        )

        read_record, created = NotificationRead.objects.get_or_create(
            notification=notification,
            user=request.user
        )

        return Response({
            'detail': 'اعلان خوانده شد.',
            'id': notification.id,
            'is_read': True,
            'read_at': read_record.read_at,
        })


class NotificationReadAllView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def patch(self, request):
        user = request.user

        unread_ids = list(
            visible_notifications(user)
            .exclude(read_records__user=user)
            .values_list('id', flat=True)
        )

        with transaction.atomic():
            NotificationRead.objects.bulk_create(
                [
                    NotificationRead(
                        notification_id=notification_id,
                        user=user
                    )
                    for notification_id in unread_ids
                ],
                ignore_conflicts=True
            )

        return Response({
            'detail': 'همه اعلان‌ها خوانده شدند.',
            'unread_count': 0,
        })


class NotificationUnreadCountView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        unread_count = (
            visible_notifications(request.user)
            .exclude(read_records__user=request.user)
            .count()
        )

        return Response({
            'unread_count': unread_count
        })
