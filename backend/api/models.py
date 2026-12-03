import uuid
from django.db import models

class OwnedRecord(models.Model):
    """Browser-scoped anonymous records. The UUID is a locator, not authentication."""
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    owner = models.UUIDField(db_index=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    class Meta:
        abstract = True

class MoodEntry(OwnedRecord):
    MOODS = [(v, v.title()) for v in ("great", "good", "okay", "sad", "stressed")]
    mood = models.CharField(max_length=16, choices=MOODS)
    note = models.CharField(max_length=1000, blank=True)

class JournalEntry(OwnedRecord):
    title = models.CharField(max_length=120)
    content = models.TextField(max_length=10000)

class ForumPost(models.Model):
    CATEGORIES = [(v, v.title()) for v in ("share", "questions", "support")]
    username = models.CharField(max_length=30)
    category = models.CharField(max_length=16, choices=CATEGORIES)
    title = models.CharField(max_length=120)
    content = models.TextField(max_length=3000)
    likes = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True, db_index=True)
    is_published = models.BooleanField(default=False)  # Requires moderator approval.

class ForumLike(models.Model):
    post = models.ForeignKey(ForumPost, on_delete=models.CASCADE, related_name="like_records")
    client_id = models.UUIDField()
    class Meta:
        constraints = [models.UniqueConstraint(fields=["post", "client_id"], name="one_like_per_client_post")]
