from django.contrib import admin
from .models import UserProfile, AccountRequest

admin.site.register(UserProfile)
admin.site.register(AccountRequest)