
from django.contrib import admin
from .models import Category, Program


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'created_at')
    search_fields = ('name',)


@admin.register(Program)
class ProgramAdmin(admin.ModelAdmin):
    list_display = (
        'title',
        'type',
        'category',
        'organizer',
        'status',
        'created_at',
    )
    list_filter = ('type', 'status', 'category', 'method')
    search_fields = ('title', 'organizer__username')
