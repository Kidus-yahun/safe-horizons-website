from django.contrib import admin
from .models import ForumLike, ForumPost, JournalEntry, MoodEntry

@admin.register(ForumPost)
class ForumPostAdmin(admin.ModelAdmin):
    list_display = ("title", "username", "category", "is_published", "created_at")
    list_filter = ("is_published", "category", "created_at")
    search_fields = ("title", "content", "username")
    actions = ("approve_posts", "hide_posts")

    @admin.action(description="Approve selected posts for public display")
    def approve_posts(self, request, queryset): queryset.update(is_published=True)

    @admin.action(description="Hide selected posts")
    def hide_posts(self, request, queryset): queryset.update(is_published=False)

admin.site.register((MoodEntry, JournalEntry, ForumLike))
