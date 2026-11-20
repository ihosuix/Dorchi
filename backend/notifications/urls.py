
from django.urls import path

from .views import (
    AdminNotificationListCreateView,
    UserNotificationListView,
    AdminNotificationDeleteView,
    NotificationReadView,
    NotificationReadAllView,
    NotificationUnreadCountView,
)


urlpatterns = [
    path(
        'admin/',
        AdminNotificationListCreateView.as_view(),
        name='admin-notifications'
    ),

    path(
        'my/',
        UserNotificationListView.as_view(),
        name='user-notifications'
    ),

    path(
        'my/unread-count/',
        NotificationUnreadCountView.as_view(),
        name='notification-unread-count'
    ),

    path(
        'my/read-all/',
        NotificationReadAllView.as_view(),
        name='notification-read-all'
    ),

    path(
        'my/<int:pk>/read/',
        NotificationReadView.as_view(),
        name='notification-read'
    ),

    path(
        'admin/<int:pk>/',
        AdminNotificationDeleteView.as_view(),
        name='admin-notification-delete'
    ),
]
