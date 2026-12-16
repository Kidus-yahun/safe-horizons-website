# Safe Horizons

Safe Horizons is a teen mental wellness website with self-care tools, resource pages, a private journal, mood tracking, and a moderated community forum.

## Features

- **Self-care tools** – guided breathing exercise and mindfulness exercises
- **Mood tracker** – log moods and review past entries
- **Private journal** – write entries stored against an anonymous browser ID
- **Community forum** – share posts that stay hidden until a moderator approves them
- **Resources & help pages** – mental wellness resources and a get-help page

## Tech stack

| Layer    | Stack |
| -------- | ----- |
| Frontend | React 18, Vite 6, Tailwind CSS 4, MUI, Radix UI, shadcn/ui components |
| Backend  | Django 5.1+, Django REST-style JSON views, django-cors-headers |
| Database | SQLite locally, PostgreSQL in production (`dj-database-url`) |
| Deploy   | Netlify (frontend), Render (Django API + PostgreSQL via `render.yaml`) |

## Project structure

```
.
├── src/                    # React frontend
│   ├── main.tsx            # App entry point
│   ├── app/
│   │   ├── App.tsx         # Root component and page routing
│   │   ├── components/     # Pages and UI components
│   │   │   ├── ui/         # shadcn/ui primitives
│   │   │   └── figma/      # Figma Make generated components
│   │   └── lib/api.ts      # API client (uses X-Client-ID header)
│   └── styles/             # Global styles
├── backend/                # Django API
│   ├── api/                # Moods, journal, forum endpoints
│   ├── safe_horizons/      # Django project settings
│   ├── manage.py
│   └── README.md           # Backend setup, endpoints, deployment notes
├── guidelines/             # Design/AI guidelines for this project
├── index.html
├── vite.config.ts          # Vite config (proxies /api to Django)
├── netlify.toml            # Netlify build + SPA redirect
└── render.yaml             # Render Blueprint for the API and database
```

## Requirements

- Node.js (18+ recommended) and npm
- Python 3.10+ and pip (Django 5.1 requires Python 3.10 or newer)

## Run locally

Install the dependencies:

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

Vite proxies `/api` requests to Django at `127.0.0.1:8000`. For an isolated Python environment and moderator account setup, see [backend/README.md](backend/README.md).

## Scripts

| Command         | Description                      |
| --------------- | -------------------------------- |
| `npm run dev`   | Start the Vite dev server        |
| `npm run build` | Build the production bundle to `dist/` |

## API overview

The Django API serves mood entries, journal entries, and forum posts. A random browser UUID is sent as `X-Client-ID` to partition per-browser data. See [backend/README.md](backend/README.md) for the full endpoint list, moderation flow, and security notes.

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

## Credits

UI components from [shadcn/ui](https://ui.shadcn.com/) (MIT) and photos from [Unsplash](https://unsplash.com). See [ATTRIBUTIONS.md](ATTRIBUTIONS.md).
