
from django.db import models
from django.contrib.auth.models import User


class UserProfile(models.Model):
    USER_TYPES = [
        ('normal', 'کاربر عادی'),
        ('organizer', 'برگزارکننده'),
    ]

    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name='profile'
    )

    user_type = models.CharField(
        max_length=20,
        choices=USER_TYPES,
        default='normal'
    )

    full_name = models.CharField(
        max_length=150,
        blank=True
    )

    phone = models.CharField(
        max_length=20,
        blank=True
    )

    avatar = models.ImageField(
        upload_to='profiles/avatars/',
        blank=True,
        null=True
    )

    def __str__(self):
        return self.user.username


class AccountRequest(models.Model):
    STATUS_CHOICES = [
        ('pending', 'در انتظار بررسی'),
        ('approved', 'تأیید شده'),
        ('rejected', 'رد شده'),
    ]

    ACTIVITY_CHOICES = [
        ('educational', 'آموزشی'),
        ('technology', 'فناوری'),
        ('artistic', 'هنری'),
        ('cultural', 'فرهنگی'),
        ('other', 'سایر'),
    ]

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='account_requests'
    )

    full_name = models.CharField(max_length=150)
    phone = models.CharField(max_length=20)

    activity = models.CharField(
        max_length=30,
        choices=ACTIVITY_CHOICES
    )

    organization_name = models.CharField(
        max_length=200,
        blank=True
    )

    address = models.TextField()
    description = models.TextField(blank=True)

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='pending'
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.get_status_display()}"
