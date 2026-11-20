
from django.contrib.auth.models import User
from django.db import transaction
from django.db.models import Case, When, Value, IntegerField
from django.shortcuts import get_object_or_404

from rest_framework import generics, status
from rest_framework.permissions import AllowAny, IsAuthenticated, IsAdminUser
from rest_framework.authtoken.views import ObtainAuthToken
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.parsers import JSONParser, MultiPartParser, FormParser

from .serializers import (
    RegisterSerializer,
    AccountRequestSerializer,
    AdminUserSerializer,
    UserProfileSerializer,
    ChangePasswordSerializer
)

from .models import AccountRequest, UserProfile

from notifications.models import Notification


class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]


class LoginView(ObtainAuthToken):
    pass


class LogoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        request.user.auth_token.delete()

        return Response(
            {'message': 'با موفقیت خارج شدید.'},
            status=status.HTTP_200_OK
        )


class AccountRequestCreateView(generics.CreateAPIView):
    serializer_class = AccountRequestSerializer
    permission_classes = [IsAuthenticated]


class AccountRequestListView(generics.ListAPIView):
    serializer_class = AccountRequestSerializer
    permission_classes = [IsAdminUser]

    def get_queryset(self):
        return AccountRequest.objects.annotate(
            status_order=Case(
                When(status='pending', then=Value(1)),
                When(status='approved', then=Value(2)),
                When(status='rejected', then=Value(3)),
                output_field=IntegerField()
            )
        ).order_by('status_order', '-created_at')


class AccountRequestDecisionView(APIView):
    permission_classes = [IsAdminUser]

    def post(self, request, pk):
        account_request = get_object_or_404(AccountRequest, pk=pk)

        if account_request.status != 'pending':
            return Response(
                {'message': 'این درخواست قبلاً بررسی شده است.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        decision = request.data.get('decision')

        if decision not in ['approved', 'rejected']:
            return Response(
                {'message': 'عملیات نامعتبر است.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        account_request.status = decision
        account_request.save()

        if decision == 'approved':
            profile, created = UserProfile.objects.get_or_create(
                user=account_request.user
            )

            profile.user_type = 'organizer'
            profile.save()

            Notification.objects.create(
                title='درخواست برگزارکنندگی تأیید شد',
                message=(
                    'درخواست شما برای تبدیل حساب به حساب برگزارکننده '
                    'تأیید شده است. اکنون می‌توانید دوره و رویداد ثبت کنید.'
                ),
                category='account',
                recipient=account_request.user,
                created_by=request.user
            )

        else:
            Notification.objects.create(
                title='درخواست برگزارکنندگی رد شد',
                message=(
                    'درخواست شما برای تبدیل حساب به حساب برگزارکننده '
                    'تأیید نشد. برای اطلاعات بیشتر می‌توانید با مدیریت تماس بگیرید.'
                ),
                category='account',
                recipient=account_request.user,
                created_by=request.user
            )

        return Response({
            'message': 'وضعیت درخواست با موفقیت تغییر کرد.',
            'status': account_request.status
        }, status=status.HTTP_200_OK)


# دریافت و ویرایش اطلاعات پروفایل
class CurrentUserView(APIView):
    permission_classes = [IsAuthenticated]
    parser_classes = [JSONParser, MultiPartParser, FormParser]

    def get_profile(self, request):
        profile, created = UserProfile.objects.get_or_create(
            user=request.user
        )
        return profile

    def get(self, request):
        profile = self.get_profile(request)

        serializer = UserProfileSerializer(
            profile,
            context={'request': request}
        )

        return Response(
            serializer.data,
            status=status.HTTP_200_OK
        )

    @transaction.atomic
    def patch(self, request):
        profile = self.get_profile(request)

        serializer = UserProfileSerializer(
            profile,
            data=request.data,
            partial=True,
            context={'request': request}
        )

        serializer.is_valid(raise_exception=True)
        serializer.save()

        return Response({
            'message': 'اطلاعات حساب با موفقیت به‌روزرسانی شد.',
            'user': serializer.data
        }, status=status.HTTP_200_OK)


# تغییر رمز عبور
class ChangePasswordView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = ChangePasswordSerializer(
            data=request.data,
            context={'request': request}
        )

        serializer.is_valid(raise_exception=True)

        user = request.user

        user.set_password(
            serializer.validated_data['new_password']
        )

        user.save(update_fields=['password'])

        return Response({
            'message': 'رمز عبور با موفقیت تغییر کرد.'
        }, status=status.HTTP_200_OK)


class MyAccountRequestView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        account_request = AccountRequest.objects.filter(
            user=request.user
        ).order_by('-created_at').first()

        if not account_request:
            return Response({
                'status': None
            })

        serializer = AccountRequestSerializer(account_request)

        return Response(serializer.data)


# Admin User Management

class AdminUserListView(generics.ListAPIView):
    queryset = User.objects.filter(
        is_superuser=False,
        is_staff=False
    ).order_by('-date_joined')

    serializer_class = AdminUserSerializer
    permission_classes = [IsAdminUser]


class AdminUserStatusView(APIView):
    permission_classes = [IsAdminUser]

    def patch(self, request, pk):
        user = get_object_or_404(
            User,
            pk=pk,
            is_staff=False,
            is_superuser=False
        )

        is_active = request.data.get('is_active')

        if not isinstance(is_active, bool):
            return Response(
                {'message': 'وضعیت ارسالی نامعتبر است.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        user.is_active = is_active
        user.save(update_fields=['is_active'])

        return Response({
            'message': 'وضعیت حساب با موفقیت تغییر کرد.',
            'is_active': user.is_active
        }, status=status.HTTP_200_OK)


class AdminUserDeleteView(APIView):
    permission_classes = [IsAdminUser]

    def delete(self, request, pk):
        user = get_object_or_404(
            User,
            pk=pk,
            is_staff=False,
            is_superuser=False
        )

        user.delete()

        return Response(status=status.HTTP_204_NO_CONTENT)
