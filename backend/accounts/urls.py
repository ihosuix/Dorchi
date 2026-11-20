
from django.urls import path

from .views import (
    RegisterView,
    LoginView,
    LogoutView,
    AccountRequestCreateView,
    AccountRequestListView,
    AccountRequestDecisionView,
    CurrentUserView,
    ChangePasswordView,
    MyAccountRequestView,
    AdminUserListView,
    AdminUserStatusView,
    AdminUserDeleteView,
)


urlpatterns = [
    # Authentication
    path(
        'register/',
        RegisterView.as_view(),
        name='register'
    ),

    path(
        'login/',
        LoginView.as_view(),
        name='login'
    ),

    path(
        'logout/',
        LogoutView.as_view(),
        name='logout'
    ),

    # User Profile
    path(
        'me/',
        CurrentUserView.as_view(),
        name='current-user'
    ),

    path(
        'change-password/',
        ChangePasswordView.as_view(),
        name='change-password'
    ),

    # Account Requests
    path(
        'account-request/',
        AccountRequestCreateView.as_view(),
        name='account-request'
    ),

    path(
        'my-account-request/',
        MyAccountRequestView.as_view(),
        name='my-account-request'
    ),

    # Admin Account Requests
    path(
        'admin/account-requests/',
        AccountRequestListView.as_view(),
        name='admin-account-requests'
    ),

    path(
        'admin/account-requests/<int:pk>/decision/',
        AccountRequestDecisionView.as_view(),
        name='admin-account-request-decision'
    ),

    # Admin User Management
    path(
        'admin/users/',
        AdminUserListView.as_view(),
        name='admin-users'
    ),

    path(
        'admin/users/<int:pk>/status/',
        AdminUserStatusView.as_view(),
        name='admin-user-status'
    ),

    path(
        'admin/users/<int:pk>/',
        AdminUserDeleteView.as_view(),
        name='admin-user-delete'
    ),
]
