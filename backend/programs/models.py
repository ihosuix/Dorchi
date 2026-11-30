
from django.db import models
from django.conf import settings


class Category(models.Model):
    name = models.CharField(max_length=100, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name


class Program(models.Model):

    PROGRAM_TYPES = [
        ('course', 'دوره'),
        ('event', 'رویداد'),
    ]

    METHODS = [
        ('in_person', 'حضوری'),
        ('online', 'آنلاین'),
    ]

    STATUSES = [
        ('pending', 'در انتظار تأیید'),
        ('approved', 'تأیید شده'),
        ('rejected', 'رد شده'),
    ]

    title = models.CharField(max_length=200)
    type = models.CharField(max_length=10, choices=PROGRAM_TYPES)

    category = models.ForeignKey(
        Category,
        on_delete=models.PROTECT,
        related_name='programs'
    )

    description = models.TextField()

    start_date = models.DateField()
    start_time = models.TimeField()
    end_date = models.DateField(null=True, blank=True)

    method = models.CharField(max_length=20, choices=METHODS)
    location = models.TextField(blank=True)
    contact = models.CharField(max_length=255, blank=True)

    capacity = models.PositiveIntegerField()
    price = models.PositiveIntegerField(default=0)

    registration_start = models.DateField()
    registration_end = models.DateField()

    image = models.ImageField(
        upload_to='programs/',
        null=True,
        blank=True
    )

    organizer = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='programs'
    )

    status = models.CharField(
        max_length=10,
        choices=STATUSES,
        default='pending'
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title


class ProgramRegistration(models.Model):

    REGISTRATION_STATUSES = [
        ('registered', 'ثبت‌نام شده'),
        ('cancelled', 'لغو شده'),
    ]

    program = models.ForeignKey(
        Program,
        on_delete=models.CASCADE,
        related_name='registrations'
    )

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='program_registrations'
    )

    full_name = models.CharField(max_length=150)
    phone = models.CharField(max_length=11)
    email = models.EmailField(blank=True)
    description = models.TextField(blank=True, max_length=500)

    status = models.CharField(
        max_length=20,
        choices=REGISTRATION_STATUSES,
        default='registered'
    )

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['program', 'user'],
                name='unique_program_registration'
            )
        ]

        ordering = ['-created_at']

    def __str__(self):
        return f'{self.user} - {self.program}'


class ProgramEditRequest(models.Model):

    STATUSES = [
        ('pending', 'در انتظار بررسی'),
        ('approved', 'تأیید شده'),
        ('rejected', 'رد شده'),
    ]

    program = models.ForeignKey(
        Program,
        on_delete=models.CASCADE,
        related_name='edit_requests'
    )

    organizer = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='program_edit_requests'
    )

    changes = models.JSONField(default=dict)

    status = models.CharField(
        max_length=10,
        choices=STATUSES,
        default='pending'
    )

    reviewed_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='reviewed_program_edits'
    )

    rejection_reason = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    reviewed_at = models.DateTimeField(
        null=True,
        blank=True
    )

    class Meta:
        ordering = ['-created_at']

        constraints = [
            models.UniqueConstraint(
                fields=['program'],
                condition=models.Q(status='pending'),
                name='unique_pending_program_edit'
            )
        ]

    def __str__(self):
        return f'{self.program.title} - {self.get_status_display()}'
