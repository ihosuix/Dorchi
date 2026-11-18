
from django.urls import path

from .views import (
    UserConversationView,
    AdminConversationListView,
    AdminConversationDetailView,
    AdminReplyView,
)

urlpatterns = [
    # کاربر
    path(
        'conversation/',
        UserConversationView.as_view(),
        name='user-conversation'
    ),

    # مدیریت پشتیبانی
    path(
        'admin/conversations/',
        AdminConversationListView.as_view(),
        name='admin-conversations'
    ),

    path(
        'admin/conversations/<int:pk>/',
        AdminConversationDetailView.as_view(),
        name='admin-conversation-detail'
    ),

    path(
        'admin/conversations/<int:pk>/messages/',
        AdminReplyView.as_view(),
        name='admin-conversation-reply'
    ),
]
