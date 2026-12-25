# AI Agent Instructions — ExamSaathi

Read this file at the start of every task in this repository.

## Founder Context
- The founder builds and manages ExamSaathi primarily through AI assistants.
- Communicate clearly in simple Hinglish/English without unnecessary jargon.
- Proactively guide the founder on the next logical task when appropriate.

## Source of Truth (Read Before Building)
1. **`PROJECT_PLAN.md`** — Single master task board (`T-01` to `T-20`) and product vision. Always check this first when asked to work on a task or "next task".
2. **`docs/PRD.md`** — Detailed functional specifications for Student and Coaching flows.
3. **`docs/INSTITUTE_PORTAL_DESIGN.md`** — Exact DB schema, RBAC roles, API routes, and multi-tenant isolation rules for the Coaching Portal.
4. **`docs/ARCHITECTURE.md`** — Security standards (BCrypt, RBAC, rate limiting, safe file uploads) and performance standards.

## Tech Stack & Workspace Layout
- **Frontend**: `examsaathi-frontend/` (React 19, Vite 8, React Router v7, Tailwind CSS v4, Lucide icons)
- **Backend**: `examsaathi-backend/` (Spring Boot, Java 21, MySQL 8, JPA)

## Non-Negotiable Engineering Rules
1. **Design Consistency**: Use ExamSaathi's clean navy/blue palette (`#172554`, `#2563EB`, `#F8FAFC`), Lucide icons, and static Tailwind CSS classes (never construct dynamic class strings like `bg-${color}-100`).
2. **Mobile-First**: Ensure every new UI works cleanly on small mobile screens (`360px`) as well as desktop.
3. **Scroll Behavior**: Keep `ScrollToTop` intact so every page opens at the top by default.
4. **Security**: Never commit `.env` or secrets; always enforce auth/role/ownership checks on backend APIs; never send mock test answer keys before submission.
5. **Mandatory Verification**:
   - After frontend edits, run `npm run lint` and `npm run build` in `examsaathi-frontend/`.
   - After backend edits, run `./mvnw test` (or `mvnw.cmd test` on Windows) in `examsaathi-backend/`.
6. **Auto-Update Tracking**: Whenever a task (`T-01`..`T-20`) is completed, automatically mark it `[x]` in `PROJECT_PLAN.md` and `ROADMAP.md`, and add an entry under `[Unreleased]` in `CHANGELOG.md`.
7. **Screenshots for Important Changes & Issues**: For major UI additions or visual bug fixes, include Mobile (`360px`) and Desktop screenshots in GitHub Issues/PRs (and `docs/screenshots/` if saved in repo).
