import json
import uuid
from django.http import JsonResponse
from django.utils import timezone
from django.db.models import F
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
from .models import ForumLike, ForumPost, JournalEntry, MoodEntry

def response_error(message, status=400):
    return JsonResponse({"error": message}, status=status)

def parse_body(request):
    try:
        return json.loads(request.body or b"{}")
    except (json.JSONDecodeError, UnicodeDecodeError):
        return None

def owner_from(request):
    raw = request.headers.get("X-Client-ID", "")
    try:
        return uuid.UUID(raw)
    except (ValueError, AttributeError):
        return None

def stamp(value):
    return int(value.timestamp() * 1000)

def display_date(value):
    local = timezone.localtime(value)
    return f"{local.month}/{local.day}/{local.year}"

def health(request):
    return JsonResponse({"status": "ok"})

@csrf_exempt
@require_http_methods(["GET", "POST"])
def moods(request):
    owner = owner_from(request)
    if not owner: return response_error("A valid X-Client-ID is required.")
    if request.method == "GET":
        rows = MoodEntry.objects.filter(owner=owner).order_by("-created_at")[:30]
        return JsonResponse({"results": [{"id": str(x.pk), "mood": x.mood, "note": x.note, "date": display_date(x.created_at), "timestamp": stamp(x.created_at)} for x in rows]})
    data = parse_body(request)
    if not isinstance(data, dict): return response_error("Invalid JSON.")
    if data.get("mood") not in dict(MoodEntry.MOODS): return response_error("Choose a valid mood.")
    note = data.get("note", "")
    if not isinstance(note, str) or len(note) > 1000: return response_error("Note must be 1000 characters or fewer.")
    entry = MoodEntry.objects.create(owner=owner, mood=data["mood"], note=note)
    return JsonResponse({"id": str(entry.pk), "mood": entry.mood, "note": entry.note, "date": display_date(entry.created_at), "timestamp": stamp(entry.created_at)}, status=201)

@csrf_exempt
@require_http_methods(["DELETE"])
def mood_detail(request, entry_id):
    owner = owner_from(request)
    if not owner: return response_error("A valid X-Client-ID is required.")
    deleted, _ = MoodEntry.objects.filter(pk=entry_id, owner=owner).delete()
    return JsonResponse({}, status=204) if deleted else response_error("Entry not found.", 404)

@csrf_exempt
@require_http_methods(["GET", "POST"])
def journal(request):
    owner = owner_from(request)
    if not owner: return response_error("A valid X-Client-ID is required.")
    if request.method == "GET":
        rows = JournalEntry.objects.filter(owner=owner).order_by("-created_at")[:200]
        return JsonResponse({"results": [{"id": str(x.pk), "title": x.title, "content": x.content, "date": display_date(x.created_at), "timestamp": stamp(x.created_at)} for x in rows]})
    data = parse_body(request)
    if not isinstance(data, dict): return response_error("Invalid JSON.")
    title, content = data.get("title", ""), data.get("content", "")
    if not isinstance(title, str) or not isinstance(content, str) or not content.strip(): return response_error("A journal entry is required.")
    if len(title) > 120 or len(content) > 10000: return response_error("Title or entry is too long.")
    entry = JournalEntry.objects.create(owner=owner, title=title or "Journal entry", content=content)
    return JsonResponse({"id": str(entry.pk), "title": entry.title, "content": entry.content, "date": display_date(entry.created_at), "timestamp": stamp(entry.created_at)}, status=201)

@csrf_exempt
@require_http_methods(["DELETE"])
def journal_detail(request, entry_id):
    owner = owner_from(request)
    if not owner: return response_error("A valid X-Client-ID is required.")
    deleted, _ = JournalEntry.objects.filter(pk=entry_id, owner=owner).delete()
    return JsonResponse({}, status=204) if deleted else response_error("Entry not found.", 404)

@csrf_exempt
@require_http_methods(["GET", "POST"])
def forum_posts(request):
    if request.method == "GET":
        rows = ForumPost.objects.filter(is_published=True).order_by("-created_at")[:100]
        return JsonResponse({"results": [{"id": str(x.pk), "username": x.username, "avatar": "#9fb8d3", "category": x.category, "title": x.title, "content": x.content, "timestamp": stamp(x.created_at), "likes": x.likes, "replies": 0} for x in rows]})
    data = parse_body(request)
    if not isinstance(data, dict): return response_error("Invalid JSON.")
    username, title, content, category = (data.get(k) for k in ("username", "title", "content", "category"))
    if not all(isinstance(x, str) for x in (username, title, content, category)) or category not in dict(ForumPost.CATEGORIES): return response_error("Complete all post fields with a valid category.")
    if not username.strip() or len(username) > 30 or not title.strip() or len(title) > 120 or not content.strip() or len(content) > 3000: return response_error("Check required fields and character limits.")
    post = ForumPost.objects.create(username=username.strip(), title=title.strip(), content=content.strip(), category=category)
    return JsonResponse({"id": post.pk, "status": "pending_moderation"}, status=202)

@csrf_exempt
@require_http_methods(["POST"])
def like_post(request, post_id):
    client_id = owner_from(request)
    if not client_id: return response_error("A valid X-Client-ID is required.")
    post = ForumPost.objects.filter(pk=post_id, is_published=True).first()
    if not post: return response_error("Post not found.", 404)
    _, created = ForumLike.objects.get_or_create(post=post, client_id=client_id)
    if created: ForumPost.objects.filter(pk=post_id).update(likes=F("likes") + 1)
    post.refresh_from_db()
    return JsonResponse({"likes": post.likes})
