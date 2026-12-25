# ExamSaathi

**ExamSaathi** is a student-first web platform for **Bihar Board (BSEB) Class 10 & Class 12** exam preparation — combining structured study resources, bilingual mock tests, chapter-wise tests, short notes, video lectures, board updates, and a planned **Coaching & Institute Partner Portal**.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| **Frontend** | React 19, Vite 8, React Router v7, Tailwind CSS v4, Lucide Icons (`examsaathi-frontend/`) |
| **Backend** | Spring Boot (Java 21), Spring Data JPA, REST API (`examsaathi-backend/`) |
| **Database** | MySQL 8 |
| **Deployment** | Docker Compose / Nginx / Vercel / Render |

---

## Repository Structure

```text
examsaathi/
├── PROJECT_PLAN.md                    # MASTER CONTROL FILE: Vision + T-01..T-20 Task Board + AI Prompts
├── AGENTS.md                          # Auto-instructions for AI assistants working on this repo
├── README.md                          # Project overview & documentation index
├── ROADMAP.md                         # Phased product roadmap & task checklist
├── CHANGELOG.md                       # Release & change history
├── CONTRIBUTING.md                    # Branching, commit style & PR guidelines
├── SECURITY.md                        # Secret handling & vulnerability reporting
├── docs/
│   ├── PRD.md                         # Product Requirements Document (features & user flows)
│   ├── INSTITUTE_PORTAL_DESIGN.md     # Architecture & DB design for Coaching/Institute access
│   └── ARCHITECTURE.md                # System diagram, security checklist, CI/CD & backups
├── .github/
│   ├── PULL_REQUEST_TEMPLATE.md       # PR verification checklist
│   └── ISSUE_TEMPLATE/                # GitHub templates for tracking features & bugs
├── examsaathi-frontend/               # React + Vite frontend application
└── examsaathi-backend/                # Spring Boot + MySQL backend API
```

---

## Documentation Index

| Document | Purpose |
| --- | --- |
| [PROJECT_PLAN.md](./PROJECT_PLAN.md) | **Start here** — Single master task board (`T-01` to `T-20`), vision & simple AI prompts |
| [AGENTS.md](./AGENTS.md) | Persistent instructions so AI assistants automatically follow project rules & update progress |
| [ROADMAP.md](./ROADMAP.md) | Master checklist of what is built, what is next, and phase-by-phase priorities |
| [docs/PRD.md](./docs/PRD.md) | Full product blueprint: Student flow, all Class 10/12 modules, Video hub, Contact & Institute flow |
| [docs/INSTITUTE_PORTAL_DESIGN.md](./docs/INSTITUTE_PORTAL_DESIGN.md) | Database schema, roles, APIs, and security design for Coaching Institute onboarding |
| [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) | System architecture, security standards, PWA/performance, CI/CD & database backups |
| [CHANGELOG.md](./CHANGELOG.md) | Version history of shipped features and fixes |
| [CONTRIBUTING.md](./CONTRIBUTING.md) | Git branching, commit conventions, and local verification guide |
| [SECURITY.md](./SECURITY.md) | Secret hygiene and vulnerability disclosure rules |
| [examsaathi-frontend/README.md](./examsaathi-frontend/README.md) | Local development, Docker setup, hosting, and question bank scripts |

---

## How to Track Future Work on GitHub

1. **Product Vision & Specs** live in [`docs/PRD.md`](./docs/PRD.md).
2. **Milestone Checklist** lives in [`ROADMAP.md`](./ROADMAP.md) — check off items `[x]` as each feature ships.
3. **Daily Tasks & Bugs** should be created as **GitHub Issues** (using the templates in `.github/ISSUE_TEMPLATE/`) and organized on a **GitHub Projects** Kanban board (`Backlog → In Progress → Testing → Done`).
