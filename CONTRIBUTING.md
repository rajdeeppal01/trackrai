# Contributing to TrackrAI

Thank you for your interest in contributing to **TrackrAI**! Whether it's fixing a bug, improving documentation, adding ATS email parsers, or proposing a new feature, contributions are welcome.

## Development Setup

### Option 1: Docker Compose (fastest)

```bash
cp backend/.env.example backend/.env
docker compose up --build
```

- Frontend: `http://localhost:3000`
- Backend API & Swagger docs: `http://localhost:8000/docs`

### Option 2: Run Services Locally

**Prerequisites:** Python 3.11+ and Node.js 20+.

1. **Backend (FastAPI):**
   ```bash
   cd backend
   python -m venv venv
   # Windows: venv\Scripts\activate
   # macOS/Linux: source venv/bin/activate
   pip install -r requirements.txt
   cp .env.example .env
   uvicorn app.main:app --reload --port 8000
   ```
   By default, the backend falls back to a local SQLite database (`trackrai.db`) if `DATABASE_URL` is not pointed at PostgreSQL.

2. **Frontend (Next.js):**
   ```bash
   cd frontend-next
   cp .env.example .env.local
   npm install
   npm run dev
   ```

## Pull Request Workflow

1. Fork the repository and create a feature branch from `main`:
   ```bash
   git checkout -b feat/your-feature-name
   ```
2. Keep commits focused and descriptive (e.g., `feat:`, `fix:`, `docs:`, `chore:`).
3. Verify your changes locally:
   - Frontend lint/build: `cd frontend-next && npm run lint && npm run build`
   - Backend checks: `cd backend && pytest`
4. Never commit `.env`, `.env.local`, API keys, or local database files.
5. Open a Pull Request against `main` using the PR template and link any related issue.

## Reporting Bugs & Requesting Features

Please use the GitHub Issue templates for [bug reports](.github/ISSUE_TEMPLATE/bug_report.md) and [feature requests](.github/ISSUE_TEMPLATE/feature_request.md). For security vulnerabilities, see [SECURITY.md](SECURITY.md).
