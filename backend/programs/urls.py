
from django.urls import path
from .views import (
    CategoryListView,
    ProgramListView,
    ProgramCreateView,
    MyProgramsView,
    AdminProgramListView,
    AdminProgramDecisionView,
    AdminProgramDeleteView,
)

urlpatterns = [
    path('categories/', CategoryListView.as_view(), name='category-list'),
    path('', ProgramListView.as_view(), name='program-list'),
    path('create/', ProgramCreateView.as_view(), name='program-create'),
    path('my-programs/', MyProgramsView.as_view(), name='my-programs'),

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
]
