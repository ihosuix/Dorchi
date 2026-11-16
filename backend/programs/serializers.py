
from rest_framework import serializers
from .models import Category, Program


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
            'created_at',
        ]
