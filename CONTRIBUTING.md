# Contributing to ExamSaathi

Thank you for contributing to **ExamSaathi**! Follow this workflow to keep the codebase clean, reliable, and easy to deploy.

---

## 1. Branching Strategy

| Branch | Purpose |
| --- | --- |
| `main` | Production-ready code (always deployable) |
| `dev` | Integration branch for upcoming release (optional for solo dev) |
| `feat/<short-name>` | New feature (e.g., `feat/video-lectures`, `feat/coaching-portal`) |
| `fix/<short-name>` | Bug fix (e.g., `fix/scroll-to-top`, `fix/mock-timer`) |
| `docs/<short-name>` | Documentation updates (e.g., `docs/roadmap`) |

---

## 2. Commit Message Convention

Use clear, conventional prefixes:

- `feat:` New feature (e.g., `feat: add subject-wise video lectures page`)
- `fix:` Bug fix (e.g., `fix: reset scroll position on route change`)
- `ui:` Design / layout polish (e.g., `ui: redesign guide class selection`)
- `docs:` Documentation changes (e.g., `docs: add coaching portal blueprint`)
- `refactor:` Code cleanup without changing behavior
- `chore:` Dependencies, build config, tooling

---

## 3. Before Opening a Pull Request

Run checks locally:

```bash
# Frontend checks
cd examsaathi-frontend
npm run lint
npm run build

# Backend checks
cd ../examsaathi-backend
./mvnw test
```

Ensure:
- [ ] No secrets or `.env` files are staged
- [ ] Works cleanly on mobile (`360px`) and desktop viewports
- [ ] [ROADMAP.md](./ROADMAP.md) is updated if a milestone task was completed
