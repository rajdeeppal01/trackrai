# TrackrAI

> **Open-source, self-hostable AI job application tracker & career dashboard** — manage your entire application pipeline, automate inbox status syncing, match resumes against job descriptions, and organize cold outreach in one place.

**Live instance:** [https://trackrai.in/](https://trackrai.in/)

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE) ![Next.js](https://img.shields.io/badge/Next.js-16-black) ![React](https://img.shields.io/badge/React-19-61dafb) ![FastAPI](https://img.shields.io/badge/FastAPI-0.139-009688) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Supabase-336791) ![TailwindCSS](https://img.shields.io/badge/Tailwind-v4-38bdf8)

---

## Why TrackrAI?

Job seekers often juggle hundreds of applications across messy spreadsheets or expensive closed-source trackers. TrackrAI is a modern, self-hostable full-stack application that brings pipeline tracking, ATS email parsing, resume matching, and follow-up workflows into an open codebase you can run locally, deploy for yourself, or extend.

## Key Features

- **Analytics Dashboard:** Live pipeline stats (total, active, offers, rejections), GitHub-style activity heatmap, upcoming deadlines, and trend insights.
- **Kanban Application Pipeline:** Accessible drag-and-drop board (`@dnd-kit`) with spring physics animations (`framer-motion`) across `Applied`, `OA`, `Interview`, `HR`, `Offer`, and `Rejected` stages.
- **AI Gmail Sync & ATS Email Parsing:** Optional Google OAuth integration that scans your inbox for job updates and uses batched LLM analysis with enterprise ATS parsing (Workday, Taleo, Eightfold) to update application statuses automatically.
- **ATS Resume Matcher & Grader:** Compare your resume against any job description for an AI match score, missing keyword analysis, and improvement suggestions.
- **Multi-Resume Manager:** Store, organize, and switch between tailored resumes for different roles.
- **Cold Outreach Vault & Follow-up Drafts:** Track networking and cold emails end-to-end (`Pending`, `Answered Yes`, `Answered No`, `Completed`) and generate follow-up drafts for applications stuck in `Applied` for over 7 days.
- **Security Built In:** JWT authentication, bcrypt password hashing, strict CORS configuration, `slowapi` rate limiting (with optional Redis storage), and optional Sentry error tracking.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | Next.js 16 (App Router), React 19, Tailwind CSS v4, Framer Motion, `@dnd-kit`, Recharts |
| Backend | Python 3.11+, FastAPI, SQLAlchemy 2.0, Pydantic v2, Alembic |
| Database | PostgreSQL (Supabase / self-hosted) with SQLite fallback for local development |
| AI & Integrations | Google Gemini API, Gmail OAuth (optional), Razorpay (optional) |

---

## Self-Hosting & Quick Start

### Option 1: Docker Compose (Recommended)

Run PostgreSQL, the FastAPI backend, and the Next.js frontend with a single command:

```bash
git clone https://github.com/rajdeeppal01/trackrai.git
cd trackrai

cp backend/.env.example backend/.env
# Add your SECRET_KEY and GEMINI_API_KEY in backend/.env

docker compose up --build
```

- **Web App:** `http://localhost:3000`
- **Backend API & Swagger Docs:** `http://localhost:8000/docs`
- **Health Check:** `http://localhost:8000/health`

### Option 2: Manual Local Development

**Prerequisites:** Python 3.11+ and Node.js 20+.

#### 1. Backend (FastAPI)

```bash
cd backend
python -m venv venv

# Windows:
venv\Scripts\activate
# macOS / Linux:
# source venv/bin/activate

pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000
```

> If `DATABASE_URL` is left at its default in `.env`, the backend automatically uses a local SQLite database (`trackrai.db`). See [backend/.env.example](backend/.env.example) for all supported environment variables.

#### 2. Frontend (Next.js)

```bash
cd frontend-next
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`. All browser requests to `/api/*` are proxied to `NEXT_PUBLIC_API_URL` (default `http://localhost:8000`) via [frontend-next/next.config.mjs](frontend-next/next.config.mjs).

---

## Core API Endpoints

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/health` | Backend health check |
| `POST` | `/auth/register`, `/auth/login` | Account registration & JWT authentication |
| `GET`, `POST` | `/applications` | List and create job applications |
| `POST` | `/copilot/match` | Run ATS resume-to-JD matcher |
| `GET`, `POST` | `/resumes` | Manage stored resumes |
| `POST` | `/gmail/auth-url`, `/gmail/sync` | Connect Gmail OAuth & run inbox scan |
| `GET`, `POST` | `/cold-emails` | Track cold outreach & networking |

Interactive API documentation is available at `/docs` when running the backend locally.

---

## Project Structure

```text
trackrai/
├── backend/
│   ├── app/
│   │   ├── main.py          # FastAPI app, CORS, rate limiter, routers
│   │   ├── database.py      # SQLAlchemy engine (PostgreSQL / SQLite fallback)
│   │   ├── models.py        # ORM models
│   │   ├── schemas.py       # Pydantic v2 schemas
│   │   ├── security.py      # Token encryption & security helpers
│   │   └── routes/          # auth, applications, copilot, gmail, resumes, cold_emails, ...
│   ├── Dockerfile
│   ├── .env.example
│   └── requirements.txt
├── frontend-next/
│   ├── src/
│   │   ├── app/             # Next.js App Router pages
│   │   ├── components/      # Kanban board, dashboard widgets, modals
│   │   ├── context/         # Auth & theme providers
│   │   └── api/             # Axios API client (/api/*)
│   ├── Dockerfile
│   ├── .env.example
│   └── package.json
├── docker-compose.yml
├── CONTRIBUTING.md
├── SECURITY.md
└── LICENSE
```

---

## Contributing & Community

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) and our [Code of Conduct](CODE_OF_CONDUCT.md) before opening a pull request.

- **Bugs & Feature Requests:** Open an issue using the [GitHub Issue templates](.github/ISSUE_TEMPLATE).
- **Security Vulnerabilities:** Please follow [SECURITY.md](SECURITY.md) instead of opening a public issue.

## License

TrackrAI is open-source software licensed under the [MIT License](LICENSE).
