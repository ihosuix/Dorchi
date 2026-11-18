
from django.conf import settings
from django.db import models


class Conversation(models.Model):

    STATUS_CHOICES = [
        ('open', 'باز'),
        ('pending', 'در انتظار پاسخ'),
        ('closed', 'بسته شده'),
    ]

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='support_conversations'
    )

    status = models.CharField(
        max_length=10,
        choices=STATUS_CHOICES,
        default='open'
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-updated_at']

    def __str__(self):
        return f'گفتگوی {self.user} - {self.get_status_display()}'


class SupportMessage(models.Model):

    SENDER_CHOICES = [
        ('user', 'کاربر'),
        ('admin', 'پشتیبان'),
        ('system', 'سیستم'),
    ]

    conversation = models.ForeignKey(
        Conversation,
        on_delete=models.CASCADE,
        related_name='messages'
    )

    sender = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='support_messages'
    )

    sender_type = models.CharField(
        max_length=10,
        choices=SENDER_CHOICES
    )

    message = models.TextField()

    page_url = models.URLField(
        max_length=500,
        blank=True,
        default=''
    )

    page_title = models.CharField(
        max_length=200,
        blank=True,
        default=''
    )

    is_read = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['created_at']

    def __str__(self):
        return f'{self.get_sender_type_display()}: {self.message[:50]}'
