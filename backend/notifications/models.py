
from django.db import models
from django.contrib.auth.models import User


class Notification(models.Model):

    AUDIENCE_CHOICES = [
        ('all', 'همه کاربران'),
        ('normal', 'کاربران عادی'),
        ('organizer', 'برگزارکنندگان'),
    ]

    CATEGORY_CHOICES = [
        ('general', 'عمومی'),
        ('account', 'حساب کاربری'),
        ('program', 'دوره و رویداد'),
        ('system', 'سیستم'),
    ]

    title = models.CharField(max_length=100)
    message = models.TextField(max_length=1000)

    audience = models.CharField(
        max_length=20,
        choices=AUDIENCE_CHOICES,
        default='all'
    )

    category = models.CharField(
        max_length=20,
        choices=CATEGORY_CHOICES,
        default='general'
    )

    recipient = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name='received_notifications'
    )

    created_by = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        related_name='created_notifications'
    )

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.title


class NotificationRead(models.Model):

    notification = models.ForeignKey(
        Notification,
        on_delete=models.CASCADE,
        related_name='read_records'
    )

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='notification_read_records'
    )

    read_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['notification', 'user'],
                name='unique_notification_read_per_user'
            )
        ]

    def __str__(self):
        return (
            f'{self.user.username} - '
            f'{self.notification.title}'
        )
