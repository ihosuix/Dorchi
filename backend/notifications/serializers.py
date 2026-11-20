
from rest_framework import serializers

from .models import Notification, NotificationRead


class NotificationSerializer(serializers.ModelSerializer):
    created_by = serializers.StringRelatedField(read_only=True)

    recipient = serializers.PrimaryKeyRelatedField(
        read_only=True
    )

    is_read = serializers.SerializerMethodField()
    read_at = serializers.SerializerMethodField()

    class Meta:
        model = Notification
        fields = [
            'id',
            'title',
            'message',
            'audience',
            'category',
            'recipient',
            'created_by',
            'created_at',
            'is_read',
            'read_at',
        ]
        read_only_fields = [
            'id',
            'recipient',
            'created_by',
            'created_at',
            'is_read',
            'read_at',
        ]

    def get_read_record(self, obj):
        request = self.context.get('request')

        if not request or not request.user.is_authenticated:
            return None

        prefetched = getattr(
            obj,
            'current_user_read_records',
            None
        )

        if prefetched is not None:
            return prefetched[0] if prefetched else None

        return NotificationRead.objects.filter(
            notification=obj,
            user=request.user
        ).first()

    def get_is_read(self, obj):
        return self.get_read_record(obj) is not None

    def get_read_at(self, obj):
        record = self.get_read_record(obj)

        if record:
            return record.read_at

        return None
