# Run ExamSaathi Locally

This project has 3 parts:

- **Frontend:** React + Vite (`src/`, `vite.config.js`)
- **Backend:** Spring Boot, Java 21 (`examsaathi-backenddemo/`)
- **Database:** MySQL 8.4

You can run it two ways. Pick one.

---

## Option A — Docker (easiest, recommended)

Starts MySQL + Backend + Frontend together with one command.

### Prerequisites

- Docker Desktop installed and running

```bash
docker info
```

If that errors, open Docker Desktop and wait until it's ready.

### 1. Create `.env` (no need to create it yourself)

Run this single command from the project root — it auto-generates `.env` with random passwords:

```bash
DB_PASS=$(openssl rand -base64 24); ROOT_PASS=$(openssl rand -base64 24); TOKEN=$(openssl rand -base64 24); printf "DB_USERNAME=examsaathi\nDB_PASSWORD=%s\nDB_ROOT_PASSWORD=%s\nADMIN_API_TOKEN=%s\n\nVITE_API_BASE_URL=\n" "$DB_PASS" "$ROOT_PASS" "$TOKEN" > .env && cat .env
```

What it does:

- Creates `.env` with a strong random `DB_PASSWORD`, `DB_ROOT_PASSWORD`, and `ADMIN_API_TOKEN`
- Prints the generated `.env` so you can see the values
- Sets `VITE_API_BASE_URL=` empty (frontend uses the Nginx proxy in Docker)

> Want your own passwords instead? Edit `.env` after generating it, or run `cp .env.example .env` and edit it manually.
>
> `.env` is required — the stack will refuse to start with `Set DB_USERNAME in .env` if any of these is missing. Keep `.env` out of source control.

### 2. Start everything

```bash
docker compose up --build -d
```

### 3. Verify

```bash
docker compose ps
curl http://localhost:8080/api/health
curl http://localhost:8080/api/subjects
```

Expected:

- `docker compose ps` → all services `Up`, `db` is `healthy`
- `/api/health` → `{"status":"UP","service":"ExamSaathi API"}`

Then open in your browser:

**http://localhost:8080**

### 4. Stop / Restart

```bash
# Stop (keep data)
docker compose down

# Start again
docker compose up -d

# Rebuild after code changes
docker compose up --build -d

# Full reset (delete DB volume and re-seed)
docker compose down -v
```

Ports used:

| Service | URL / Port |
|---------|------------|
| Frontend (Nginx) | http://localhost:8080 |
| Backend API | http://localhost:8081 (inside Docker) |
| MySQL | `3306` on host (local override enabled) |

---

## Option B — Run locally without Docker (for development)

Use this when you want Vite hot-reload + fast backend restarts.

### Prerequisites

- Node.js 22+ (`node -v`)
- Java 21 (`java -version`)
- MySQL 8 running locally

### 1. Create the database

```sql
CREATE DATABASE examsaathi;
```

### 2. Start the backend (terminal 1)

```bash
cd examsaathi-backenddemo
export DB_URL=jdbc:mysql://localhost:3306/examsaathi
export DB_USERNAME=your-mysql-user
export DB_PASSWORD=your-mysql-password
export ADMIN_API_TOKEN=pick-a-long-random-admin-token
./mvnw spring-boot:run
```

Backend runs at **http://localhost:8081**

> On first start it creates tables (`DDL_AUTO=update`) and seeds the question banks.

### 3. Start the frontend (terminal 2, from project root)

```bash
npm ci
npm run dev
```

Open the printed URL — usually **http://localhost:5173**

Vite proxies `/api` to `http://localhost:8081` (see `vite.config.js`), so no extra config needed.

### Useful commands

```bash
npm run lint          # lint
npm run build         # production build
npm run preview       # preview the build
./mvnw test           # backend unit tests (inside examsaathi-backenddemo/)
```

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| `Set DB_USERNAME in .env` error | Create `.env` from `.env.example` (Step A.1) |
| Port `8080` busy | Stop the other app, or change `8080:80` in `docker-compose.yml` to e.g. `8081:80` and open that URL |
| Port `3306` busy | Stop local MySQL, or remove the `ports` block in `docker-compose.override.yml` |
| Backend won't connect to DB | Check `DB_URL`, `DB_USERNAME`, `DB_PASSWORD` match your MySQL; check `DB_ROOT_PASSWORD` if using Docker |
| `curl /api/health` fails | Check logs: `docker compose logs -f backend` (Docker) or backend terminal (no Docker) |
| Frontend shows no questions | Backend must be running on `8081` and DB must have seeded data. First Docker run seeds automatically. |
| `docker compose ps` shows unhealthy | Wait 30s and retry `curl http://localhost:8080/api/health`, or view `docker compose logs -f db` |

---

## Project structure

```
.
├── src/                          # React frontend
├── examsaathi-backenddemo/       # Spring Boot backend
├── public/pdfs/notes/            # Subject PDFs
├── docker-compose.yml            # Full stack (db + backend + frontend)
├── docker-compose.override.yml   # Exposes MySQL on 3306 locally
├── Dockerfile.web                # Frontend build (Node -> Nginx)
├── vite.config.js                # Dev proxy: /api -> localhost:8081
├── .env.example                  # Copy this to .env
└── RUN_LOCALLY.md                # This file
```
