from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),

    path('api/accounts/', include('accounts.urls')),
    path('api/programs/', include('programs.urls')),
    path('api/notifications/', include('notifications.urls')),
    path('api/support/', include('support.urls')),
]