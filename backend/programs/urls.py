
from django.urls import path

from .views import (
    CategoryListView,
    AdminCategoryListCreateView,
    AdminCategoryDetailView,
    ProgramListView,
    ProgramCreateView,
    MyProgramsView,
    AdminProgramListView,
    AdminProgramDecisionView,
    AdminProgramDeleteView,
    ProgramRegistrationCreateView,
    MyRegistrationsView,
    ProgramRegistrationCancelView,
    AdminRegistrationListView,
    AdminRegistrationStatsView,
    AdminRegistrationProgramListView,
    AdminProgramRegistrationReportView,
)


urlpatterns = [
    # Categories
    path(
        'categories/',
        CategoryListView.as_view(),
        name='category-list'
    ),

    path(
        'admin/categories/',
        AdminCategoryListCreateView.as_view(),
        name='admin-category-list-create'
    ),

    path(
        'admin/categories/<int:pk>/',
        AdminCategoryDetailView.as_view(),
        name='admin-category-detail'
    ),

    # Programs
    path(
        '',
        ProgramListView.as_view(),
        name='program-list'
    ),

    path(
        'create/',
        ProgramCreateView.as_view(),
        name='program-create'
    ),

    path(
        'my-programs/',
        MyProgramsView.as_view(),
        name='my-programs'
    ),

    path(
        'admin/programs/',
        AdminProgramListView.as_view(),
        name='admin-program-list'
    ),

    path(
        'admin/programs/<int:pk>/decision/',
        AdminProgramDecisionView.as_view(),
        name='admin-program-decision'
    ),

    path(
        'admin/programs/<int:pk>/',
        AdminProgramDeleteView.as_view(),
        name='admin-program-delete'
    ),

    # User Registrations
    path(
        'my-registrations/',
        MyRegistrationsView.as_view(),
        name='my-registrations'
    ),

    path(
        '<int:program_id>/register/',
        ProgramRegistrationCreateView.as_view(),
        name='program-register'
    ),

    path(
        'registrations/<int:pk>/cancel/',
        ProgramRegistrationCancelView.as_view(),
        name='program-registration-cancel'
    ),

    # Admin Registrations
    path(
        'admin/registrations/',
        AdminRegistrationListView.as_view(),
        name='admin-registration-list'
    ),

    path(
        'admin/registrations/stats/',
        AdminRegistrationStatsView.as_view(),
        name='admin-registration-stats'
    ),

    path(
        'admin/registrations/programs/',
        AdminRegistrationProgramListView.as_view(),
        name='admin-registration-program-list'
    ),

    path(
        'admin/registrations/programs/<int:program_id>/report/',
        AdminProgramRegistrationReportView.as_view(),
        name='admin-program-registration-report'
    ),
]
