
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

## Deploy the frontend and backend

The frontend runs on Netlify and the Django API runs as a separate service. A Render Blueprint is included in `render.yaml` to set up the Django service and PostgreSQL database:

1. In Render, create a **Blueprint** from this repository and apply `render.yaml`. This creates a web service and a managed PostgreSQL database. Check Render's current pricing before applying; the database and always-on web plan may incur charges.
2. After the API deploys, copy its service URL (for example, `https://safe-horizons-api.onrender.com`). In the Render service environment, set `CORS_ALLOWED_ORIGINS` to the exact Netlify site origin, such as `https://your-site.netlify.app` (no trailing slash), then redeploy the API.
3. In Netlify, import this GitHub repository. The included `netlify.toml` sets the build command to `npm run build` and publish directory to `dist`.
4. In Netlify's environment variables, set `VITE_API_URL` to the API URL followed by `/api`, such as `https://safe-horizons-api.onrender.com/api`. Trigger a new deploy after setting it.
5. Check `https://your-api.onrender.com/api/health/`. It should return `{"status":"ok"}`.

The backend uses PostgreSQL in production and runs Django migrations when the service starts. Do not use real journal or mood data until you have reviewed the privacy and account limitations described below.

## Notes

- Forum posts are hidden until a moderator approves them in Django admin.
- Mood and journal entries are linked to a browser ID. This is not account-level access control; do not store identifying or highly sensitive information.
- Configure a production database, HTTPS, environment secrets, backups, and a staffed moderation process before deploying for real users.
