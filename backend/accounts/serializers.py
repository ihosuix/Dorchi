
import re

from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.db import transaction

from rest_framework import serializers

from .models import UserProfile, AccountRequest


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['username', 'password']

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            password=validated_data['password']
        )

        UserProfile.objects.create(user=user)

        return user


class AccountRequestSerializer(serializers.ModelSerializer):

    class Meta:
        model = AccountRequest
        fields = [
            'id',
            'full_name',
            'phone',
            'activity',
            'organization_name',
            'address',
            'description',
            'status',
            'created_at',
        ]

        read_only_fields = ['id', 'status', 'created_at']

    def create(self, validated_data):
        return AccountRequest.objects.create(
            user=self.context['request'].user,
            **validated_data
        )


class AdminUserSerializer(serializers.ModelSerializer):
    user_type = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = [
            'id',
            'username',
            'date_joined',
            'is_active',
            'user_type',
        ]

    def get_user_type(self, obj):
        profile = UserProfile.objects.filter(user=obj).first()

        if profile:
            return profile.user_type

        return 'normal'


# اطلاعات و ویرایش پروفایل
class UserProfileSerializer(serializers.ModelSerializer):
    username = serializers.CharField(
        source='user.username',
        read_only=True
    )

    email = serializers.EmailField(
        source='user.email',
        required=False,
        allow_blank=True
    )

    user_type = serializers.CharField(read_only=True)

    organization_name = serializers.SerializerMethodField()

    avatar = serializers.ImageField(
        required=False,
        allow_null=True
    )

    class Meta:
        model = UserProfile
        fields = [
            'username',
            'full_name',
            'phone',
            'email',
            'user_type',
            'organization_name',
            'avatar',
        ]

        read_only_fields = [
            'username',
            'user_type',
            'organization_name',
        ]

    def get_organization_name(self, obj):
        if obj.user_type != 'organizer':
            return ''

        account_request = AccountRequest.objects.filter(
            user=obj.user,
            status='approved'
        ).order_by('-created_at', '-id').first()

        return (
            account_request.organization_name
            if account_request else ''
        )

    def validate_full_name(self, value):
        value = value.strip()

        if value and len(value) < 3:
            raise serializers.ValidationError(
                'نام و نام خانوادگی باید حداقل ۳ کاراکتر داشته باشد.'
            )

        return value

    def validate_phone(self, value):
        value = value.strip()

        if value and not re.fullmatch(r'09\d{9}', value):
            raise serializers.ValidationError(
                'شماره موبایل باید ۱۱ رقم و با 09 شروع شود.'
            )

        return value

    def validate_avatar(self, value):
        if value is None:
            return value

        if value.size > 2 * 1024 * 1024:
            raise serializers.ValidationError(
                'حجم تصویر نباید بیشتر از ۲ مگابایت باشد.'
            )

        from PIL import Image, UnidentifiedImageError

        try:
            value.seek(0)

            image = Image.open(value)
            image.verify()

            if image.format not in ['JPEG', 'PNG', 'WEBP']:
                raise serializers.ValidationError(
                    'فرمت تصویر باید JPG، PNG یا WebP باشد.'
                )

        except (UnidentifiedImageError, OSError, ValueError):
            raise serializers.ValidationError(
                'فایل انتخاب‌شده تصویر معتبری نیست.'
            )

        finally:
            value.seek(0)

        return value

    def update(self, instance, validated_data):
        user_data = validated_data.pop('user', {})

        avatar_changed = 'avatar' in validated_data

        old_avatar_name = (
            instance.avatar.name
            if instance.avatar else None
        )

        old_avatar_storage = (
            instance.avatar.storage
            if instance.avatar else None
        )

        with transaction.atomic():

            if 'email' in user_data:
                instance.user.email = user_data['email']
                instance.user.save(update_fields=['email'])

            instance = super().update(instance, validated_data)

            new_avatar_name = (
                instance.avatar.name
                if instance.avatar else None
            )

            if (
                avatar_changed
                and old_avatar_name
                and old_avatar_name != new_avatar_name
                and old_avatar_storage
            ):
                def delete_old_avatar():
                    old_avatar_storage.delete(old_avatar_name)

                transaction.on_commit(delete_old_avatar)

        return instance


# تغییر رمز عبور
class ChangePasswordSerializer(serializers.Serializer):
    current_password = serializers.CharField(
        write_only=True,
        trim_whitespace=False
    )

    new_password = serializers.CharField(
        write_only=True,
        trim_whitespace=False
    )

    confirm_password = serializers.CharField(
        write_only=True,
        trim_whitespace=False
    )

    def validate(self, attrs):
        user = self.context['request'].user

        current_password = attrs['current_password']
        new_password = attrs['new_password']
        confirm_password = attrs['confirm_password']

        if not user.check_password(current_password):
            raise serializers.ValidationError({
                'current_password': 'رمز عبور فعلی اشتباه است.'
            })

        if new_password != confirm_password:
            raise serializers.ValidationError({
                'confirm_password': 'تکرار رمز عبور مطابقت ندارد.'
            })

        if current_password == new_password:
            raise serializers.ValidationError({
                'new_password': 'رمز جدید باید با رمز فعلی متفاوت باشد.'
            })

        try:
            validate_password(new_password, user=user)

        except ValidationError as error:
            raise serializers.ValidationError({
                'new_password': error.messages
            })

        return attrs
