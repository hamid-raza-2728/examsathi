# ExamSaathi Product Roadmap

This roadmap tracks every feature of **ExamSaathi** from current state to a full-scale **Bihar Board Student + Coaching Institute Platform**.

**Legend:**
- `[x]` Built & live in codebase
- `[~]` Partially built / needs enhancement
- `[ ]` Planned (next to build)

---

## Current Feature Status Overview

| Area | Status | Notes |
| --- | --- | --- |
| Student Auth (Register / Login / Profile) | `[x]` | Working BCrypt auth, class & stream persistence, and post-login redirect to `/dashboard` |
| Class 10 & Class 12 Selection | `[x]` | Persisted in user account (`studentClass`, `stream`) with guided setup & personalized `/dashboard` |
| Full-Length Mock Tests (Class 10 & 12) | `[x]` | Bilingual (Hindi + English), timer, redesigned result dashboard & question review |
| Chapter-wise Objective Tests | `[x]` | 30-question chapter-wise tests for Class 10 & 12 + quick links to chapter short notes |
| Subject-wise Short Notes (PDFs) | `[x]` | Downloadable Hindi short notes PDFs per subject |
| Chapter-wise Short Notes | `[x]` | Interactive chapter-by-chapter short notes for all 21 subjects (105 chapters) with revision progress & Quick VVI Q&A |
| Subjective VVI Questions (2 & 5 Marks) | `[ ]` | Chapter-wise short & long answer VVI questions with model answers (50% of BSEB paper) |
| Official Model Papers & Formula Sheets | `[ ]` | BSEB official model paper sets + 1-page formula/dates/reactions cheat sheets |
| Subject-wise Video Lectures | `[ ]` | Curated chapter-wise video library per class & subject (embedded player) |
| Previous Year Papers (PYQs) | `[x]` | Year-wise & subject-wise Bihar Board papers |
| Point-to-Point Study Guide | `[x]` | Exam pattern, subject strategy, daily timetable, OMR tips, career & scholarships |
| Bihar Board Official Info | `[~]` | Official links & notices live; live backend notice feed optional/planned |
| About & Contact Page | `[x]` | Live; Contact page supports Student, Teacher/Educator & Coaching/Institute requests with structured backend storage |
| Coaching / Institute Portal (B2B) | `[ ]` | Admin approval, Institute Dashboard, custom resource upload & batch student access |

---

## Phase 1 — Personalized Student Onboarding & Dashboard (Priority: High)

Goal: Student comes to ExamSaathi → logs in / signs up → selects Class (10 or 12 + Stream) → lands directly on a clean dashboard containing everything for their class.

- [x] **Save Class & Stream in User Account** (`AppUser` entity: `studentClass`, `stream`, `board`)
- [x] **Post-Login Onboarding Step**: First-time login prompts student to select Class 10 or Class 12 (and Science / Commerce / Arts for Class 12)
- [x] **Personalized Student Dashboard (`/dashboard`)**:
  - One-click cards for: Subject Notes, Chapter Short Notes, Full Mock Tests, Chapter-wise Tests, Previous Year Papers, Study Guide, Bihar Board Info
  - Quick class/stream switcher in dashboard header & profile
  - Recent test scores summary & Bihar Board exam countdown
- [x] **Protected & Guest-Friendly Access**: Allow browsing previews, require login to save test attempts & access personalized dashboard
- [ ] **Forgot Password & Password Reset**: Email/OTP-based password recovery (BCrypt password hashing already active on backend)
- [~] **Board Exam Countdown & Study Streak**: Live Bihar Board exam countdown shipped on `/dashboard`; synced study streak planned

---

## Phase 2 — Complete Study Content Hub (Priority: High)

Goal: Every subject for Class 10 and Class 12 has 5 structured pillars in one place: **Notes, Short Notes, Videos, Chapter Tests, Full Tests**.

- [x] **Chapter-wise Short Notes**:
  - Structured chapter-by-chapter key exam points, revision progress tracker, print option, and bilingual Quick VVI Q&A self-check mode for all Class 10 & Class 12 subjects (`ChapterNotes.jsx`)
- [ ] **Subject-wise Notes Hub**:
  - Complete subject revision notes organized cleanly by Class 10 & Class 12 streams
- [ ] **Subject-wise Video Lectures (`/class10/bihar/videos`, `/class12/bihar/videos`)**:
  - Chapter-wise curated video lectures per subject
  - Clean embedded video player (YouTube unlisted/public embeds or hosted video URLs)
  - Mark video as "Watched" to track completion
- [ ] **Unified Subject Workspace**:
  - Clicking any subject (e.g., Class 10 Science) shows tabs: `Chapters & Short Notes` | `Subject PDF Notes` | `Video Lectures` | `Chapter Tests` | `Full Mock Test` | `PYQs`
- [ ] **Study Guide Enhancements**:
  - Add downloadable exam timetable / formula cheat-sheets inside Class 10 & Class 12 guides
- [ ] **Subjective VVI Questions (2-Mark & 5-Mark)**:
  - Chapter-wise most important short & long answer questions with clean step-by-step model answers (covers the 50% subjective half of Bihar Board exams)
- [ ] **Official Model Papers & 1-Page Cheat Sheets**:
  - Bihar Board official model sets (with solutions) + 1-page Formula Sheets, Chemical Reactions, History Dates & Writer Lists
- [ ] **"Report Question / Doubt" Button**:
  - 1-click button inside mock tests to report a typo/wrong answer so question quality stays 100% accurate

---

## Phase 3 — Bihar Board Live Hub & Dual-Purpose Contact (Priority: Medium)

Goal: Keep students updated on official BSEB news and let coaching owners smoothly apply for platform access.

- [x] **Enhanced Contact Page (`/contact`)**:
  - Category selector for **Student Support**, **Teacher / Educator Collaboration**, and **Coaching / Institute Access Request** with structured backend storage (`ContactMessage`) and admin-protected `GET /api/contact` listing
- [ ] **Live Bihar Board Notice Feed**:
  - Admin endpoint to publish/update official BSEB notices (Admit Card, Dummy Admit Card, Model Paper, Result Dates) without redeploying frontend
- [ ] **About Page Updates**:
  - Add a dedicated section explaining ExamSaathi for Coaching Institutes & Teachers

---

## Phase 4 — Coaching & Institute Partner Portal (Priority: Major Milestone)

Goal: Coaching institutes can request access, get approved by ExamSaathi Admin, upload their own study materials/tests/videos, and share them privately with their enrolled students.

*(Full technical blueprint: [`docs/INSTITUTE_PORTAL_DESIGN.md`](./docs/INSTITUTE_PORTAL_DESIGN.md))*

- [ ] **Role-Based Access Control (RBAC)**:
  - `STUDENT` — normal learner (can also join 1 or more coaching batches via invite code)
  - `INSTITUTE_ADMIN` — coaching owner/teacher approved by ExamSaathi
  - `SUPER_ADMIN` — ExamSaathi founder/admin
- [ ] **Super Admin Panel (`/admin`)**:
  - Review incoming Coaching Access Requests
  - Approve / Reject institutes & generate Institute credentials
  - Manage platform-wide notes, videos, notices, and question banks
- [ ] **Institute Dashboard (`/institute`)**:
  - Create Batches (e.g., "Class 10 Bihar Board 2027 Batch") with unique **Batch Join Code**
  - Upload & manage institute-specific resources:
    - PDF Notes / Chapter Short Notes
    - Custom Video Lecture Links
    - Custom MCQ Tests / Assignments (with auto-ranklist & batch leaderboard)
    - Batch Announcements / Homework Noticeboard
  - Institute branding (Coaching Name, Logo & Contact shown to enrolled students)
  - View enrolled students list & their test scores
  - Tiered coaching plans / usage limits (Free Trial / Starter / Pro) for sustainable growth
- [ ] **Student "My Coaching" Section**:
  - Student enters their coaching's **Batch Join Code**
  - Unlocks a dedicated **"My Coaching Resources"** tab alongside ExamSaathi's free public content

---

## Phase 5 — Analytics, Performance & Scale (Priority: Later)

- [ ] **Weak-Chapter Analytics**: Show students which chapters need more practice based on mock test history
- [ ] **Bookmark & Mistake Notebook**: Save difficult questions & notes to revise before exams
- [ ] **Cloud File Storage (S3 / Cloudflare R2)**: Store uploaded PDFs securely for institutes
- [ ] **Email / WhatsApp Notifications**: Approval alerts for coaching owners & exam reminders for students
- [ ] **PWA & Low-Data Mobile Mode**: Installable mobile app experience ("Add to Home Screen") + route code-splitting for fast 4G loading
- [ ] **Legal & Trust Pages**: Privacy Policy, Terms of Service, and Disclaimer pages (important for coaching partners, students & Google indexing)
- [ ] **CI/CD & Automated Backups**: GitHub Actions pipeline (lint + build + tests), automated daily MySQL backups, Sentry error tracking & uptime monitoring
