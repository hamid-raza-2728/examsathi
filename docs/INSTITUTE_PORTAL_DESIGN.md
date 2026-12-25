# Coaching & Institute Portal — Technical Design Blueprint

This document defines the architecture, database schema, API endpoints, and security rules required to allow **coaching institutes** to request access, upload their own study resources, and share them privately with their students on **ExamSaathi**.

---

## 1. Access Control Model (RBAC)

Extend `AppUser` (`examsaathi-backend`) with a `role` field:

| Role | Description | Access Scope |
| --- | --- | --- |
| `STUDENT` | Default role for all registered learners | Public ExamSaathi content + Private content of batches they joined |
| `INSTITUTE_ADMIN` | Coaching owner/teacher approved by ExamSaathi | Everything in `STUDENT` + Institute Dashboard to manage ONLY their own `instituteId` |
| `SUPER_ADMIN` | ExamSaathi owner/platform admin | Full platform control: approve institutes, manage global content & notices |

---

## 2. Database Schema (MySQL / JPA Entities)

### 2.1 `institute_requests` (Submitted from Contact Page)
| Column | Type | Notes |
| --- | --- | --- |
| `id` | `BIGINT PK` | Auto-increment |
| `institute_name` | `VARCHAR(150)` | Name of coaching center |
| `owner_name` | `VARCHAR(120)` | Applicant full name |
| `email` | `VARCHAR(150)` | Contact email |
| `phone` | `VARCHAR(20)` | Phone / WhatsApp number |
| `city_district` | `VARCHAR(100)` | e.g., Patna, Gaya, Muzaffarpur |
| `classes_offered` | `VARCHAR(100)` | e.g., "Class 10, Class 12 Science" |
| `approx_students` | `INT` | Estimated student count |
| `message` | `TEXT` | Additional details |
| `status` | `ENUM` | `PENDING`, `APPROVED`, `REJECTED` |
| `created_at` | `TIMESTAMP` | Request timestamp |

### 2.2 `institutes` (Approved Coaching Accounts)
| Column | Type | Notes |
| --- | --- | --- |
| `id` | `BIGINT PK` | Auto-increment |
| `name` | `VARCHAR(150)` | Coaching name |
| `slug` | `VARCHAR(100) UNIQUE` | URL-friendly identifier |
| `owner_user_id` | `BIGINT FK -> app_users.id` | Linked `INSTITUTE_ADMIN` user |
| `city_district` | `VARCHAR(100)` | Location |
| `logo_url` | `VARCHAR(500)` | Optional coaching logo for branded student view |
| `plan_tier` | `ENUM` | `FREE_TRIAL`, `STARTER`, `PRO` (controls student/storage limits) |
| `is_active` | `BOOLEAN` | Can be suspended by `SUPER_ADMIN` |
| `created_at` | `TIMESTAMP` | Activation date |

### 2.3 `institute_batches`
| Column | Type | Notes |
| --- | --- | --- |
| `id` | `BIGINT PK` | Auto-increment |
| `institute_id` | `BIGINT FK -> institutes.id` | Owning coaching |
| `title` | `VARCHAR(150)` | e.g., "Class 10 Bihar Board 2027" |
| `class_level` | `VARCHAR(10)` | `"10"` or `"12"` |
| `stream` | `VARCHAR(30)` | `NULL` / `science` / `commerce` / `arts` |
| `join_code` | `VARCHAR(16) UNIQUE` | Short code shared with students (e.g., `PATNA-10A`) |
| `is_active` | `BOOLEAN` | Toggle enrollment open/closed |

### 2.4 `batch_enrollments`
| Column | Type | Notes |
| --- | --- | --- |
| `id` | `BIGINT PK` | Auto-increment |
| `batch_id` | `BIGINT FK -> institute_batches.id` | Enrolled batch |
| `student_user_id` | `BIGINT FK -> app_users.id` | Enrolled student |
| `joined_at` | `TIMESTAMP` | Enrollment time |
| *(Unique Constraint)* | `(batch_id, student_user_id)` | Prevent duplicate enrollment |

### 2.5 `study_resources` (Supports Both Public ExamSaathi & Private Institute Content)
| Column | Type | Notes |
| --- | --- | --- |
| `id` | `BIGINT PK` | Auto-increment |
| `scope` | `ENUM` | `PUBLIC` (ExamSaathi) or `INSTITUTE` (Coaching-only) |
| `institute_id` | `BIGINT NULL FK -> institutes.id` | `NULL` for public; set for institute resources |
| `batch_id` | `BIGINT NULL FK -> institute_batches.id` | Target batch (optional if institute-wide) |
| `class_level` | `VARCHAR(10)` | `"10"` or `"12"` |
| `stream` | `VARCHAR(30)` | Optional for Class 12 |
| `subject_slug` | `VARCHAR(80)` | e.g., `mathematics`, `physics` |
| `chapter_name` | `VARCHAR(150)` | Optional for subject-level resources |
| `resource_type` | `ENUM` | `SUBJECT_NOTE_PDF`, `CHAPTER_SHORT_NOTE`, `VIDEO_LECTURE`, `ASSIGNMENT_PDF` |
| `title` | `VARCHAR(200)` | Display title |
| `content_url` | `VARCHAR(500)` | PDF URL (R2/S3/local) or YouTube/video embed URL |
| `summary_markdown` | `TEXT` | Optional in-app readable short note content |
| `created_by` | `BIGINT FK -> app_users.id` | Uploader |
| `created_at` | `TIMESTAMP` | Created timestamp |

---

## 3. REST API Blueprint

### Public / Contact
- `POST /api/institute-requests` — Coaching owner submits access request from `/contact`.

### Super Admin (`/api/admin/...` — requires `SUPER_ADMIN`)
- `GET /api/admin/institute-requests` — View all pending/approved/rejected requests.
- `POST /api/admin/institute-requests/{id}/approve` — Creates `Institute`, upgrades/creates `INSTITUTE_ADMIN` account, marks request `APPROVED`.
- `POST /api/admin/institute-requests/{id}/reject` — Marks request `REJECTED`.
- `PATCH /api/admin/institutes/{id}/status` — Activate or suspend an institute.
- `POST /api/admin/resources` — Publish global public notes, short notes, or video lectures.

### Institute Dashboard (`/api/institute/...` — requires `INSTITUTE_ADMIN`)
- `GET /api/institute/overview` — Stats (total batches, enrolled students, uploaded resources).
- `POST /api/institute/batches` — Create batch & auto-generate unique `join_code`.
- `GET /api/institute/batches` — List own batches & enrolled student counts.
- `POST /api/institute/resources` — Upload PDF note, chapter short note, or video lecture link for a batch.
- `DELETE /api/institute/resources/{id}` — Remove own uploaded resource.
- `GET /api/institute/batches/{batchId}/students` — View students enrolled in that batch.
- `POST /api/institute/batches/{batchId}/announcements` — Post batch notices, test schedules, or homework deadlines.
- `POST /api/institute/batches/{batchId}/tests` — Create custom MCQ tests for that batch with automatic score leaderboard.

### Student Coaching Access (`/api/student/...` — requires `STUDENT`)
- `POST /api/student/batches/join` — Body `{ "joinCode": "..." }` → enrolls student in batch.
- `GET /api/student/batches` — List coaching batches the student has joined.
- `GET /api/student/batches/{batchId}/resources` — Fetch notes, videos, and tests uploaded by that coaching.

---

## 4. Security & Multi-Tenant Isolation Rules

1. **Strict Ownership Checks**: Every `/api/institute/*` endpoint MUST resolve `instituteId` from the authenticated user's session/token — never trust an `instituteId` sent in the request body.
2. **Enrollment Verification**: A student requesting `/api/student/batches/{batchId}/resources` MUST have a valid row in `batch_enrollments` for `(batchId, currentUserId)` — otherwise return `403 Forbidden`.
3. **File Upload Safety**: Allow only verified PDFs (`application/pdf`, max 15 MB) with randomized filenames stored in object storage (Cloudflare R2 / AWS S3) or isolated upload storage.
4. **Password Hashing**: Use BCrypt (`PasswordEncoder`) for all user passwords before launching Institute accounts.
