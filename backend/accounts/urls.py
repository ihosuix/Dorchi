from django.urls import path
from .views import (
    RegisterView,
    LoginView,
    LogoutView,
    AccountRequestCreateView,
    AccountRequestListView,
    AccountRequestDecisionView,
    CurrentUserView,
    MyAccountRequestView,
)

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', LoginView.as_view(), name='login'),
    path('logout/', LogoutView.as_view(), name='logout'),

    path('me/', CurrentUserView.as_view(), name='current-user'),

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
]