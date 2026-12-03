import uuid
from django.db import migrations, models
import django.db.models.deletion


class Migration(migrations.Migration):
    initial = True
    dependencies = []
    operations = [
        migrations.CreateModel(
            name="ForumPost",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("username", models.CharField(max_length=30)),
                ("category", models.CharField(choices=[("share", "Share"), ("questions", "Questions"), ("support", "Support")], max_length=16)),
                ("title", models.CharField(max_length=120)),
                ("content", models.TextField(max_length=3000)),
                ("likes", models.PositiveIntegerField(default=0)),
                ("created_at", models.DateTimeField(auto_now_add=True, db_index=True)),
                ("is_published", models.BooleanField(default=False)),
            ],
        ),
        migrations.CreateModel(
            name="JournalEntry",
            fields=[
                ("id", models.UUIDField(default=uuid.uuid4, editable=False, primary_key=True, serialize=False)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("updated_at", models.DateTimeField(auto_now=True)),
                ("owner", models.UUIDField(db_index=True)),
                ("title", models.CharField(max_length=120)),
                ("content", models.TextField(max_length=10000)),
            ],
        ),
        migrations.CreateModel(
            name="MoodEntry",
            fields=[
                ("id", models.UUIDField(default=uuid.uuid4, editable=False, primary_key=True, serialize=False)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("updated_at", models.DateTimeField(auto_now=True)),
                ("owner", models.UUIDField(db_index=True)),
                ("mood", models.CharField(choices=[("great", "Great"), ("good", "Good"), ("okay", "Okay"), ("sad", "Sad"), ("stressed", "Stressed")], max_length=16)),
                ("note", models.CharField(blank=True, max_length=1000)),
            ],
        ),
        migrations.CreateModel(
            name="ForumLike",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("client_id", models.UUIDField()),
                ("post", models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, related_name="like_records", to="api.forumpost")),
            ],
        ),
        migrations.AddConstraint(
            model_name="forumlike",
            constraint=models.UniqueConstraint(fields=("post", "client_id"), name="one_like_per_client_post"),
        ),
    ]
