# System Architecture & Security Standards — ExamSaathi

This document describes ExamSaathi's technical architecture, security standards, deployment pipeline, and operational practices.

---

## 1. High-Level Architecture

```text
[ Student / Coaching Browser / Mobile PWA ]
                    │
                    ▼ HTTPS
   [ Frontend: React 19 + Vite + Tailwind CSS ]
     (Static hosting: Nginx / Vercel / CDN)
                    │
                    ▼ REST API (/api/*)
   [ Backend: Spring Boot 3 / Java 21 API ]
     ├── Auth & RBAC (STUDENT, INSTITUTE_ADMIN, SUPER_ADMIN)
     ├── Mock Tests & Server-Side Evaluation
     ├── Notes, Videos, PYQs & Bihar Board Notices
     └── Coaching Portal (Batches, Enrollments, Uploads)
                    │
         ┌──────────┴──────────┐
         ▼                     ▼
   [ MySQL 8 DB ]     [ Object Storage (R2/S3) ]
  (Users, Questions,    (Notes PDFs, PYQs,
   Attempts, Batches)    Coaching Uploads)
```

---

## 2. Security Checklist (Production Standards)

Every real student platform must enforce these security baselines:

- [ ] **Password Hashing**: Use `BCryptPasswordEncoder` in Spring Boot (never store plaintext or weak hashes).
- [ ] **Forgot Password / OTP Reset**: Time-limited, single-use reset tokens sent via email/SMS with rate limits.
- [ ] **Role-Based Access Control (RBAC)**: Enforce `STUDENT`, `INSTITUTE_ADMIN`, and `SUPER_ADMIN` checks on backend controllers — never rely only on frontend route hiding.
- [ ] **Rate Limiting**: Protect `/api/auth/login`, `/api/auth/register`, `/api/contact`, and `/api/institute-requests` against brute-force and spam.
- [ ] **Strict Multi-Tenant Isolation**: Coaching admins can only read/write resources tied to their authenticated `instituteId`; students can only view batches they are enrolled in.
- [ ] **Safe File Uploads**: Validate PDF MIME type & magic bytes, cap file size (e.g., 15 MB), rename files to random UUIDs, and serve from object storage with safe headers.
- [ ] **CORS & Secrets Hygiene**: Lock `CORS_ALLOWED_ORIGINS` to exact production domains; keep `.env`, DB passwords, and `ADMIN_API_TOKEN` strictly out of Git.
- [ ] **Server-Side Scoring**: Never send correct answer keys to the client before test submission (already implemented for mock tests).

---

## 3. Performance & Mobile Experience

Many Bihar Board students access ExamSaathi on budget Android phones and 4G networks:

- **Code Splitting**: Lazy-load large routes (`React.lazy`) and question data chunks so initial load stays under ~250 KB gzipped.
- **PWA Support**: Manifest + Service Worker so students can install ExamSaathi on their home screen and cache static assets.
- **Lightweight PDFs**: Keep subject/chapter note PDFs compressed (< 2 MB each) for fast downloads.
- **Responsive UI**: Test every screen at `360px` (small mobile), `768px` (tablet), and `1280px+` (desktop).

---

## 4. CI/CD, Testing & Backups

### Recommended GitHub Actions CI (Run on Every Push / PR)
1. **Frontend Job**: `npm ci` → `npm run lint` (`oxlint`) → `npm run build` (`vite build`)
2. **Backend Job**: `./mvnw test` (unit tests + controller tests)

### Database Backup & Recovery
- Schedule automated daily `mysqldump` backups to off-server storage (retain 7 daily + 4 weekly backups).
- Test restore procedure at least once a month before exam season traffic peaks (December–March).

### Monitoring & Observability
- Health check endpoint: `GET /api/health` monitored via uptime alerts (UptimeRobot / Better Stack).
- Error tracking: Add Sentry (free tier) for frontend JS crashes and backend 500 errors.
- Privacy-friendly analytics: Track top visited classes/subjects and mock test completion rates.
