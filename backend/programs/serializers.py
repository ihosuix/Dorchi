
from rest_framework import serializers

from accounts.models import AccountRequest

from .models import (
    Category,
    Program,
    ProgramRegistration,
    ProgramEditRequest,
)


# ==========================================
# Categories
# ==========================================

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name']


# ==========================================
# Programs
# ==========================================

class ProgramSerializer(serializers.ModelSerializer):
    organizer = serializers.SerializerMethodField()

    category_name = serializers.CharField(
        source='category.name',
        read_only=True
    )

    def get_organizer(self, obj):
        account_request = AccountRequest.objects.filter(
            user=obj.organizer,
            status='approved'
        ).order_by('-created_at', '-id').first()

        if account_request:
            organization_name = (
                account_request.organization_name or ''
            ).strip()

            if organization_name:
                return organization_name

            full_name = (
                account_request.full_name or ''
            ).strip()

            if full_name:
                return full_name

        return obj.organizer.username if obj.organizer else None

    class Meta:
        model = Program
        fields = '__all__'
        read_only_fields = [
            'id',
            'organizer',
            'status',
            'created_at',
        ]


# ==========================================
# Registration Programs
# ==========================================

class RegistrationProgramSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(
        source='category.name',
        read_only=True
    )

    class Meta:
        model = Program
        fields = [
            'id',
            'title',
            'type',
            'category_name',
            'start_date',
            'start_time',
            'end_date',
            'method',
            'location',
            'price',
            'image',
        ]


# ==========================================
# User Registrations
# ==========================================

class ProgramRegistrationSerializer(serializers.ModelSerializer):
    program = RegistrationProgramSerializer(read_only=True)

    class Meta:
        model = ProgramRegistration
        fields = [
            'id',
            'program',
            'full_name',
            'phone',
            'email',
            'description',
            'status',
            'created_at',
        ]


class ProgramRegistrationCreateSerializer(serializers.Serializer):
    full_name = serializers.CharField(
        max_length=150,
        min_length=3
    )

    phone = serializers.RegexField(
        regex=r'^09[0-9]{9}$',
        max_length=11
    )

    email = serializers.EmailField(
        required=False,
        allow_blank=True
    )

    description = serializers.CharField(
        required=False,
        allow_blank=True,
        max_length=500
    )


# ==========================================
# Admin Registrations
# ==========================================

class AdminRegistrationProgramSerializer(serializers.ModelSerializer):
    organizer_username = serializers.CharField(
        source='organizer.username',
        read_only=True
    )

    class Meta:
        model = Program
        fields = [
            'id',
            'title',
            'type',
            'capacity',
            'status',
            'organizer_username',
        ]


class AdminProgramRegistrationSerializer(serializers.ModelSerializer):
    program = AdminRegistrationProgramSerializer(read_only=True)

    username = serializers.CharField(
        source='user.username',
        read_only=True
    )

    user_full_name = serializers.SerializerMethodField()

    class Meta:
        model = ProgramRegistration
        fields = [
            'id',
            'username',
            'user_full_name',
            'program',
            'full_name',
            'phone',
            'email',
            'description',
            'status',
            'created_at',
        ]

    def get_user_full_name(self, obj):
        return obj.user.get_full_name()


# ==========================================
# Program Edit Requests
# ==========================================

class ProgramEditRequestCreateSerializer(serializers.Serializer):
    changes = serializers.JSONField()

    EDITABLE_FIELDS = {
        'title',
        'description',
        'category',
        'start_date',
        'start_time',
        'end_date',
        'method',
        'location',
        'contact',
        'capacity',
        'price',
        'registration_start',
        'registration_end',
    }

    def validate_changes(self, changes):
        if not isinstance(changes, dict) or not changes:
            raise serializers.ValidationError(
                'حداقل یک تغییر باید ارسال شود.'
            )

        invalid_fields = set(changes) - self.EDITABLE_FIELDS

        if invalid_fields:
            raise serializers.ValidationError(
                'فیلدهای غیرمجاز: {}'.format(
                    ', '.join(sorted(invalid_fields))
                )
            )

        program = self.context.get('program')

        if program is None:
            raise serializers.ValidationError(
                'دوره یا رویداد موردنظر مشخص نشده است.'
            )

        # Validate submitted fields using the original program serializer.
        program_serializer = ProgramSerializer(
            program,
            data=changes,
            partial=True,
            context=self.context
        )

        program_serializer.is_valid(raise_exception=True)

        validated_changes = program_serializer.validated_data

        # Build proposed program values.
        proposed = {
            'start_date': program.start_date,
            'end_date': program.end_date,
            'registration_start': program.registration_start,
            'registration_end': program.registration_end,
            'capacity': program.capacity,
        }

        proposed.update(validated_changes)

        start_date = proposed['start_date']
        end_date = proposed['end_date']
        registration_start = proposed['registration_start']
        registration_end = proposed['registration_end']
        capacity = proposed['capacity']

        # Validate program dates.
        if end_date is not None and end_date < start_date:
            raise serializers.ValidationError(
                'تاریخ پایان نمی‌تواند قبل از تاریخ شروع باشد.'
            )

        if registration_start > registration_end:
            raise serializers.ValidationError(
                'تاریخ شروع ثبت‌نام نمی‌تواند بعد از پایان آن باشد.'
            )

        if registration_end > start_date:
            raise serializers.ValidationError(
                'مهلت ثبت‌نام نمی‌تواند بعد از تاریخ شروع برنامه باشد.'
            )

        # Validate capacity against active registrations.
        registered_count = ProgramRegistration.objects.filter(
            program=program,
            status='registered'
        ).count()

        if capacity < registered_count:
            raise serializers.ValidationError(
                f'ظرفیت نمی‌تواند کمتر از {registered_count} ثبت‌نام فعال باشد.'
            )

        # Normalize validated values for JSON storage.
        normalized_changes = {}

        for field, value in validated_changes.items():
            if field == 'category':
                normalized_changes[field] = value.pk

            elif hasattr(value, 'isoformat'):
                normalized_changes[field] = value.isoformat()

            else:
                normalized_changes[field] = value

        return normalized_changes


# ==========================================
# Program Edit Request Details
# ==========================================

class ProgramEditRequestSerializer(serializers.ModelSerializer):
    program_title = serializers.CharField(
        source='program.title',
        read_only=True
    )

    organizer_username = serializers.CharField(
        source='organizer.username',
        read_only=True
    )

    reviewed_by_username = serializers.CharField(
        source='reviewed_by.username',
        read_only=True,
        allow_null=True
    )

    class Meta:
        model = ProgramEditRequest

        fields = [
            'id',
            'program',
            'program_title',
            'organizer',
            'organizer_username',
            'changes',
            'status',
            'reviewed_by',
            'reviewed_by_username',
            'rejection_reason',
            'created_at',
            'reviewed_at',
        ]

        read_only_fields = fields
