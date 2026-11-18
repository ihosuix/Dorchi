
from django.shortcuts import get_object_or_404
from django.db import transaction

from rest_framework import status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from rest_framework.exceptions import ValidationError

from .models import Conversation, SupportMessage
from .serializers import (
    ConversationSerializer,
    SupportMessageSerializer
)


def get_after_id(request):
    value = request.query_params.get('after_id')

    if value is None:
        return 0

    try:
        after_id = int(value)

        if after_id < 0:
            raise ValueError

        return after_id

    except (TypeError, ValueError):
        raise ValidationError({
            'after_id': 'شناسه پیام معتبر نیست.'
        })


class UserConversationView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):
        conversation = Conversation.objects.filter(
            user=request.user
        ).order_by('-updated_at').first()

        if not conversation:
            return Response({
                'conversation': None,
                'messages': []
            })

        after_id = get_after_id(request)

        messages = conversation.messages.filter(
            id__gt=after_id
        ).order_by('created_at', 'id')

        messages.filter(
            sender_type='admin',
            is_read=False
        ).update(is_read=True)

        serialized_messages = SupportMessageSerializer(
            messages,
            many=True
        ).data

        conversation_data = ConversationSerializer(
            conversation
        ).data

        conversation_data['messages'] = serialized_messages

        return Response({
            'conversation': conversation_data,
            'messages': serialized_messages
        })

    @transaction.atomic
    def post(self, request):
        message_text = str(
            request.data.get('message', '')
        ).strip()

        if not message_text:
            raise ValidationError({
                'message': 'متن پیام نمی‌تواند خالی باشد.'
            })

        if len(message_text) > 5000:
            raise ValidationError({
                'message': 'متن پیام نباید بیشتر از ۵۰۰۰ کاراکتر باشد.'
            })

        conversation = Conversation.objects.select_for_update().filter(
            user=request.user
        ).order_by('-updated_at').first()

        if not conversation:
            conversation = Conversation.objects.create(
                user=request.user,
                status='pending'
            )
        else:
            conversation.status = 'pending'
            conversation.save(
                update_fields=['status', 'updated_at']
            )

        message = SupportMessage.objects.create(
            conversation=conversation,
            sender=request.user,
            sender_type='user',
            message=message_text,
            page_url=request.data.get('page_url', '')[:500],
            page_title=request.data.get('page_title', '')[:200],
        )

        return Response(
            {
                'conversation': ConversationSerializer(
                    conversation
                ).data,
                'message': SupportMessageSerializer(
                    message
                ).data
            },
            status=status.HTTP_201_CREATED
        )


class AdminConversationListView(APIView):

    permission_classes = [IsAdminUser]

    def get(self, request):
        conversations = Conversation.objects.select_related(
            'user'
        ).prefetch_related(
            'messages'
        ).all().order_by('-updated_at')

        serializer = ConversationSerializer(
            conversations,
            many=True
        )

        return Response(serializer.data)


class AdminConversationDetailView(APIView):

    permission_classes = [IsAdminUser]

    def get(self, request, pk):
        conversation = get_object_or_404(
            Conversation.objects.select_related('user'),
            pk=pk
        )

        after_id = get_after_id(request)

        messages = conversation.messages.filter(
            id__gt=after_id
        ).order_by('created_at', 'id')

        messages.filter(
            sender_type='user',
            is_read=False
        ).update(is_read=True)

        conversation_data = ConversationSerializer(
            conversation
        ).data

        conversation_data['messages'] = (
            SupportMessageSerializer(
                messages,
                many=True
            ).data
        )

        return Response(conversation_data)

    def patch(self, request, pk):
        conversation = get_object_or_404(
            Conversation,
            pk=pk
        )

        new_status = request.data.get('status')

        if new_status not in ['open', 'pending', 'closed']:
            raise ValidationError({
                'status': 'وضعیت انتخاب‌شده معتبر نیست.'
            })

        conversation.status = new_status
        conversation.save(
            update_fields=['status', 'updated_at']
        )

        return Response(
            ConversationSerializer(conversation).data
        )


class AdminReplyView(APIView):

    permission_classes = [IsAdminUser]

    @transaction.atomic
    def post(self, request, pk):
        conversation = get_object_or_404(
            Conversation.objects.select_for_update(),
            pk=pk
        )

        message_text = str(
            request.data.get('message', '')
        ).strip()

        if not message_text:
            raise ValidationError({
                'message': 'متن پاسخ نمی‌تواند خالی باشد.'
            })

        if len(message_text) > 5000:
            raise ValidationError({
                'message': 'متن پاسخ نباید بیشتر از ۵۰۰۰ کاراکتر باشد.'
            })

        if conversation.status == 'closed':
            return Response(
                {'detail': 'این گفتگو بسته شده است.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        message = SupportMessage.objects.create(
            conversation=conversation,
            sender=request.user,
            sender_type='admin',
            message=message_text,
            is_read=False
        )

        conversation.status = 'open'
        conversation.save(
            update_fields=['status', 'updated_at']
        )

        return Response(
            SupportMessageSerializer(message).data,
            status=status.HTTP_201_CREATED
        )
