
# Safe Horizons

Safe Horizons is a teen mental wellness website with self-care tools, resource pages, a private journal, mood tracking, and a moderated community forum.

## Run locally

Install Node.js and Python, then install the dependencies:

```powershell
npm install
python -m pip install -r backend/requirements.txt
python backend/manage.py migrate
```

Start Django in one terminal and Vite in another:

```powershell
python backend/manage.py runserver
npm run dev
```

Vite proxies `/api` requests to Django at `127.0.0.1:8000`. Backend setup, API details, and deployment notes are in [backend/README.md](backend/README.md).

## Notes

- Forum posts are hidden until a moderator approves them in Django admin.
- Mood and journal entries are linked to a browser ID. This is not account-level access control; do not store identifying or highly sensitive information.
- Configure a production database, HTTPS, environment secrets, backups, and a staffed moderation process before deploying for real users.
