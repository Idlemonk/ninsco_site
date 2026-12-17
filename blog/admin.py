from django.contrib import admin
from .models import Post
# Register your models here.

@admin.register(Post)
class PostAdmin(admin.ModelAdmin):
        list_display = ('title', 'category', 'published', 'published_at')
        list_filter = ('published', 'category')
        prepopulated_fields = {'slug': ('title',)} #slug fills itself 

