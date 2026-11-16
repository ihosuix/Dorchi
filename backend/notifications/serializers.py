
from rest_framework import serializers
from .models import Notification


class NotificationSerializer(serializers.ModelSerializer):
    created_by = serializers.StringRelatedField(read_only=True)

    class Meta:
        model = Notification
        fields = [
            'id',
            'title',
            'message',
            'audience',
            'category',
            'created_by',
            'created_at',
        ]
        read_only_fields = ['id', 'created_by', 'created_at']
