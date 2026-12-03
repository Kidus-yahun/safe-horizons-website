from django.urls import path
from . import views

urlpatterns = [
    path("health/", views.health),
    path("moods/", views.moods), path("moods/<uuid:entry_id>/", views.mood_detail),
    path("journal/", views.journal), path("journal/<uuid:entry_id>/", views.journal_detail),
    path("forum/posts/", views.forum_posts), path("forum/posts/<int:post_id>/like/", views.like_post),
]
