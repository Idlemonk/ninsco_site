from django.contrib import admin

from .models import Project


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ('title', 'kind', 'client', 'featured', 'created')
    list_filter = ('kind', 'featured')
    prepopulated_fields = {'slug': ('title',)}
