# ExamSaathi

ExamSaathi is a React and Spring Boot study site for Bihar Board Class 10 and Class 12. Mock tests load question banks from MySQL through the Spring Boot API; the API checks submitted answers and returns the result review.

The `/bihar-board-info` page includes official Bihar Board portals and a supplied notice. The page also has an optional API hook for a future live-notice feed; until that endpoint is connected, it shows its static notice and official links.

Each subject page has a short downloadable PDF under `public/pdfs/notes`. Class 10 and Class 12 notes are stored separately. They are quick revision checkpoints to use with the prescribed textbook, not a replacement for the full syllabus.

## Run the complete site with Docker (recommended)

This is the proper way to start the website — one command brings up MySQL, Spring Boot backend, and the React frontend together.

### Prerequisites

- Docker Desktop installed and running. On macOS/Linux run:

```bash
docker info
```

If this errors, open Docker Desktop from the Applications folder and wait until the daemon is ready, then retry.

### 1. Create the `.env` file (auto-generate it — no need to create it yourself)

Run this single command from the project root and it will create `.env` with random passwords for you:

```bash
DB_PASS=$(openssl rand -base64 24); ROOT_PASS=$(openssl rand -base64 24); TOKEN=$(openssl rand -base64 24); printf "DB_USERNAME=examsaathi\nDB_PASSWORD=%s\nDB_ROOT_PASSWORD=%s\nADMIN_API_TOKEN=%s\n\nVITE_API_BASE_URL=\n" "$DB_PASS" "$ROOT_PASS" "$TOKEN" > .env && cat .env
```

This auto-generates `DB_PASSWORD`, `DB_ROOT_PASSWORD`, and `ADMIN_API_TOKEN` with strong random values and prints the result.

> Want your own values instead? Edit `.env` after generating it, or run `cp .env.example .env` and edit it manually.
>
> `.env` is required — the stack will refuse to start with `Set DB_USERNAME in .env` if any of these is missing. Keep `.env` out of source control.

### 2. Start everything

Run from the project root:

```bash
docker compose up --build -d
```

What this does:

| Service    | What it runs               | Port (host)                        |
| ---------- | -------------------------- | ---------------------------------- |
| `db`       | MySQL 8.4                  | Internal only (no host port)       |
| `backend`  | Spring Boot API (Java 21)  | Internal only (`8081` inside Docker)|
| `frontend` | React app via Nginx        | `8080` → open in browser           |

The backend waits for MySQL to be healthy first (`depends_on: service_healthy`), then creates tables (`DDL_AUTO=update`) and seeds the question banks on the very first start. MySQL data survives restarts in the Docker volume `examsaathi_mysql`.

### 3. Verify it is running

```bash
docker compose ps
curl http://localhost:8080/api/health
curl http://localhost:8080/api/subjects
```

Expected results:

- `docker compose ps` shows all three services as `Up` (`db` as `healthy`).
- `curl http://localhost:8080/api/health` returns `{"status":"UP","service":"ExamSaathi API"}`.
- `curl http://localhost:8080/api/subjects` returns the Class 10 / Class 12 subject list.

Then open **http://localhost:8080** in your browser.

If something fails, check logs:

```bash
docker compose logs -f backend
docker compose logs -f frontend
docker compose logs -f db
```

### 4. Stop and restart

```bash
# Stop everything (data is kept)
docker compose down

# Start again (no rebuild needed if nothing changed)
docker compose up -d

# Rebuild after code changes
docker compose up --build -d

# Full reset — deletes the database volume and re-seeds from scratch
docker compose down -v
```

> Frontend port `8080` busy? Stop any other app using it, or change the `8080:80` mapping in `docker-compose.yml` to another port such as `8081:80` and open that URL instead.

## Run services separately for development (without Docker)

Use this when you want hot reload on the frontend and quick backend restarts while coding.

### Prerequisites

- Node.js 22.12 or newer (`node -v`)
- Java 21 (`java -version`)
- MySQL 8 running locally

### 1. Create the database

```sql
CREATE DATABASE examsaathi;
```

Create a user or reuse your local credentials, and note the username and password.

### 2. Start the Spring Boot backend

From the project root:

```bash
cd examsaathi-backenddemo
export DB_URL=jdbc:mysql://localhost:3306/examsaathi
export DB_USERNAME=your-mysql-user
export DB_PASSWORD=your-mysql-password
export ADMIN_API_TOKEN=pick-a-long-random-admin-token
./mvnw spring-boot:run
```

The API listens on **http://localhost:8081** (override with `PORT=...`).

### 3. Start the React frontend

Open a second terminal from the project root:

```bash
npm ci
npm run dev
```

Open the printed local URL (usually **http://localhost:5173**). Vite proxies `/api` requests to the backend on port `8081`, so the frontend and API talk to each other without any extra config.

Run the backend unit tests with `./mvnw test`. The application-context integration test is opt-in because it needs a running MySQL database: set `RUN_MYSQL_INTEGRATION_TESTS=true` along with `DB_URL`, `DB_USERNAME`, and `DB_PASSWORD` before running the test suite.

## Hosting

For the included Docker setup, run Compose on a VPS and point a domain with HTTPS at the web container. Keep the `.env` file on the server and out of source control. Use a persistent volume or managed MySQL instance for database storage and backups.

For separate frontend and API hosts:

- Build the frontend with `VITE_API_BASE_URL` set to the public API origin, for example `https://api.example.com`.
- Set backend `CORS_ALLOWED_ORIGINS` to the exact website origin, for example `https://examsaathi.example.com`.
- Set `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `PORT`, and `ADMIN_API_TOKEN` in the API host's secret/environment settings.
- Keep `DDL_AUTO=update` during initial setup so the app can create its tables. Back up the database before upgrades.

Never put database credentials or the admin token in frontend variables. Only the API origin belongs in `VITE_API_BASE_URL`.

## Question bank maintenance

Question content is maintained in the separate Class 10 and Class 12 files under `src/pages/MockTest/data` and `src/pages/MockTest12/data`. After editing those questions, regenerate the backend seed file with `npm run questions:export`. On API startup, each bank is inserted only if that subject does not already have questions.

The PDF source generator is `scripts/generate-notes-pdfs.swift`; it writes the finished files into the class-specific folders under `public/pdfs/notes`. Class 12 Biology notes follow the unit structure of the [NCERT Class XII Biology textbook](https://ncert.nic.in/textbook/pdf/lebo1ps.pdf).

Question and subject write endpoints require the `X-Admin-Token` header. Public mock-test endpoints only return question text and options; correct answers are checked server-side after submission.
