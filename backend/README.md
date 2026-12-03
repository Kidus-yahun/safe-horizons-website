# Safe Horizons Django API

The React app talks to this Django API for mood entries, journal entries, and community posts. The browser creates a random UUID and sends it as `X-Client-ID`; mood and journal records are partitioned by that ID. Anyone with access to the same browser storage can use those records, and clearing browser storage loses the key. This is not an account or a secure private vault. Avoid entering identifying or highly sensitive information.

## Local setup

From the `backend` directory:

```powershell
py -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
py manage.py migrate
py manage.py createsuperuser
py manage.py runserver
```

In a second terminal, from the repository root, run `npm install` and `npm run dev`. Vite proxies `/api` to Django at `127.0.0.1:8000`.

## Endpoints

- `GET/POST /api/moods/`, `DELETE /api/moods/{uuid}/`
- `GET/POST /api/journal/`, `DELETE /api/journal/{uuid}/`
- `GET/POST /api/forum/posts/`, `POST /api/forum/posts/{id}/like/`
- `GET /api/health/`

Forum submissions are hidden until an administrator approves them in `/admin/`. Create a moderator account with `createsuperuser`. Likes are limited to one per browser ID and post.

## Before deployment

Set a unique `DJANGO_SECRET_KEY`, `DJANGO_DEBUG=false`, and `DJANGO_ALLOWED_HOSTS` for the deployment. Use HTTPS, a persistent production database, backups, and a privacy review before storing real user journal or mood data. The anonymous browser ID is a bearer identifier and does not provide account recovery or strong access control. Add a clear retention/deletion policy and staffed moderation process before making the forum available to teens. Serve the frontend and `/api` from the same origin, or configure an explicit trusted-origin/CORS policy for your deployment.
