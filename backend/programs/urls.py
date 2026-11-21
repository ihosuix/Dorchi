
from django.urls import path

from .views import (
    # Categories
    CategoryListView,
    AdminCategoryListCreateView,
    AdminCategoryDetailView,

    # Programs
    ProgramListView,
    ProgramCreateView,
    MyProgramsView,
    AdminProgramListView,
    AdminProgramDecisionView,
    AdminProgramDeleteView,

    # User Registrations
    ProgramRegistrationCreateView,
    MyRegistrationsView,
    ProgramRegistrationCancelView,

    # Admin Registrations
    AdminRegistrationListView,
    AdminRegistrationStatsView,
    AdminRegistrationProgramListView,
    AdminProgramRegistrationReportView,

    # Program Edit Requests
    ProgramEditRequestCreateView,
    MyProgramEditRequestsView,
    AdminProgramEditRequestListView,
    AdminProgramEditDecisionView,

    OrganizerProgramRegistrationsView,

)


urlpatterns = [

    # ==========================================
    # Categories
    # ==========================================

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

    # ==========================================
    # Programs
    # ==========================================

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

    # ==========================================
    # User Registrations
    # ==========================================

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

    # ==========================================
    # Admin Registrations
    # ==========================================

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

    # ==========================================
    # Program Edit Requests
    # ==========================================

    # ارسال درخواست ویرایش توسط برگزارکننده
    path(
        '<int:program_id>/edit-request/',
        ProgramEditRequestCreateView.as_view(),
        name='program-edit-request-create'
    ),

    # مشاهده درخواست‌های ویرایش برگزارکننده
    path(
        'edit-requests/my/',
        MyProgramEditRequestsView.as_view(),
        name='my-program-edit-requests'
    ),

    # مشاهده درخواست‌های ویرایش توسط مدیر
    path(
        'edit-requests/admin/',
        AdminProgramEditRequestListView.as_view(),
        name='admin-program-edit-requests'
    ),

    # تأیید یا رد درخواست ویرایش توسط مدیر
    path(
        'edit-requests/admin/<int:pk>/decision/',
        AdminProgramEditDecisionView.as_view(),
        name='admin-program-edit-decision'
    ),


    # ثبت‌نام‌کنندگان یک برنامه برای برگزارکننده
    path(
      '<int:program_id>/registrations/',
      OrganizerProgramRegistrationsView.as_view(),
      name='organizer-program-registrations'
    ),


]
