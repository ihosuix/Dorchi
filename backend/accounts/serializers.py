
from django.contrib.auth.models import User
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
