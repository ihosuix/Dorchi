
from rest_framework import serializers

from .models import Category, Program, ProgramRegistration


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name']


class ProgramSerializer(serializers.ModelSerializer):
    organizer = serializers.StringRelatedField(read_only=True)

    category_name = serializers.CharField(
        source='category.name',
        read_only=True
    )

    class Meta:
        model = Program
        fields = '__all__'
        read_only_fields = [
            'id',
            'organizer',
            'status',
            'created_at'
        ]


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


# اطلاعات برنامه در پنل مدیریت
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


# اطلاعات ثبت‌نام در پنل مدیریت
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
