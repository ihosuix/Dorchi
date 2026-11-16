
from django.urls import path
from .views import (
    AdminNotificationListCreateView,
    UserNotificationListView,
    AdminNotificationDeleteView,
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
        'admin/<int:pk>/',
        AdminNotificationDeleteView.as_view(),
        name='admin-notification-delete'
    ),
]
