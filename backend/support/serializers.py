
from rest_framework import serializers

from .models import Conversation, SupportMessage


class SupportMessageSerializer(serializers.ModelSerializer):

    sender_name = serializers.SerializerMethodField()

    class Meta:
        model = SupportMessage
        fields = [
            'id',
            'sender',
            'sender_type',
            'sender_name',
            'message',
            'page_url',
            'page_title',
            'is_read',
            'created_at',
        ]
        read_only_fields = fields

    def get_sender_name(self, obj):
        if obj.sender:
            full_name = obj.sender.get_full_name()
            return full_name or obj.sender.username

        return 'سیستم'


class SupportUserSerializer(serializers.Serializer):

    full_name = serializers.SerializerMethodField()
    username = serializers.CharField(read_only=True)

    def get_full_name(self, obj):
        return obj.get_full_name() or obj.username


class ConversationSerializer(serializers.ModelSerializer):

    user = SupportUserSerializer(read_only=True)
    last_message = serializers.SerializerMethodField()
    last_page_title = serializers.SerializerMethodField()
    last_page_url = serializers.SerializerMethodField()
    unread_count = serializers.SerializerMethodField()
    messages = SupportMessageSerializer(many=True, read_only=True)

    class Meta:
        model = Conversation
        fields = [
            'id',
            'user',
            'status',
            'created_at',
            'updated_at',
            'last_message',
            'last_page_title',
            'last_page_url',
            'unread_count',
            'messages',
        ]
        read_only_fields = fields

    def get_last_message(self, obj):
        message = obj.messages.order_by('-created_at').first()

        if not message:
            return None

        return SupportMessageSerializer(message).data

    def get_last_page_title(self, obj):
        message = obj.messages.exclude(
            page_title=''
        ).order_by('-created_at').first()

        return message.page_title if message else ''

    def get_last_page_url(self, obj):
        message = obj.messages.exclude(
            page_url=''
        ).order_by('-created_at').first()

        return message.page_url if message else ''

    def get_unread_count(self, obj):
        return obj.messages.filter(
            sender_type='user',
            is_read=False
        ).count()
