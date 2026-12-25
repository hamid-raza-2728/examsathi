# Product Requirements Document (PRD) — ExamSaathi

**Product Name:** ExamSaathi  
**Target Audience:** Bihar Board (BSEB) Class 10 & Class 12 Students + Local Coaching Institutes  
**Owner:** Hamid Raza

---

## 1. Product Vision

ExamSaathi is a single, distraction-free platform where:
1. **Students** log in, pick their class (Class 10 or Class 12 + Stream), and get **everything needed to score high in Bihar Board exams** — subject notes, chapter-wise short notes, full mock tests, chapter-wise tests, video lectures, previous year papers, point-to-point study guidance, and official board updates.
2. **Coaching Institutes** partner with ExamSaathi to get their own workspace where teachers can upload custom notes, tests, and videos and share them cleanly with their enrolled students.

---

## 2. User Roles

| Role | Who They Are | What They Can Do |
| --- | --- | --- |
| **Student (`STUDENT`)** | Class 10 / 12 learners | Register/login, select Class & Stream, access all public ExamSaathi study material, attempt tests, track scores, join coaching batches via Batch Code |
| **Institute Admin (`INSTITUTE_ADMIN`)** | Approved coaching owners / teachers | Log in to Institute Dashboard, create batches, upload PDFs/notes/videos/tests, share Batch Code with students, monitor student scores |
| **Platform Admin (`SUPER_ADMIN`)** | ExamSaathi owner/team | Approve/reject coaching requests, manage global syllabus/notes/tests/videos, publish Bihar Board official notices |

---

## 3. Core User Flows

### A. Student Journey (End-to-End)

```text
Landing Page (/)
   ↓
Register / Login (/register, /login)
   ↓
Class & Stream Selection (saved to student profile)
   ├── Class 10 (Bihar Board)
   └── Class 12 (Bihar Board → Science / Commerce / Arts)
   ↓
Personalized Class Dashboard (/dashboard)
   ├── Subject-wise Notes (Full Revision PDFs)
   ├── Chapter-wise Short Notes (Quick Key Points + Formulas)
   ├── Full-Length Mock Tests (Timed OMR Practice)
   ├── Chapter-wise Objective Tests (30 Questions per Chapter)
   ├── Subject-wise Video Lectures (Chapter Playlist Player)
   ├── Previous Year Question Papers (Year-wise PYQs)
   ├── Point-to-Point Study Guide (Exam Pattern, Strategy, Timetable, Career)
   ├── Bihar Board Official Info (Notices, Admit Card, Results)
   └── My Coaching (Optional: Enter Batch Code to view coaching's private resources)
```

### B. Coaching / Institute Partner Journey

```text
Contact Page (/contact) → Selects "Coaching / Institute Access Request"
   ↓
Submits Institute Name, Owner Name, Phone, Email, City, Classes Taught
   ↓
Super Admin reviews request in Admin Panel (/admin)
   ↓
Admin approves → Institute account activated & credentials/access granted
   ↓
Institute Owner logs into Institute Dashboard (/institute)
   ├── Creates Batch (e.g., "Class 10 Maths 2027") → gets Join Code (e.g., EXS-4821)
   ├── Uploads Notes (PDF), Short Notes, Video Links, Custom Tests
   └── Shares Join Code with their students
   ↓
Coaching Students enter Join Code in ExamSaathi → Access institute resources privately
```

---

## 4. Detailed Feature Requirements

### 4.1 Authentication & Class Selection
- Email/password signup & login (JWT / Session token backed by Spring Boot + MySQL with BCrypt hashing).
- **Forgot Password / Reset flow** so students & coaching owners can recover accounts easily.
- Store `classLevel` (`10` or `12`) and `stream` (`science`, `commerce`, `arts`, or `null` for Class 10) on the user profile.
- Allow changing Class/Stream anytime from Profile or Dashboard header.
- **Board Exam Countdown & Study Streak** widget on the student dashboard for daily consistency.

### 4.2 Unified Subject Hub (Class 10 & Class 12)
For every subject (e.g., Class 10 Maths, Science, SST, Hindi, English, Sanskrit, Urdu; Class 12 Science/Commerce/Arts subjects), provide:
1. **Subject-wise Notes**: Comprehensive revision PDF per subject.
2. **Chapter-wise Short Notes**: Crisp, exam-focused chapter summary (important points, formulas, dates, diagrams) readable on screen and downloadable.
3. **Chapter-wise Tests**: Focused 20–30 MCQ practice per chapter with instant explanations.
4. **Full-Length Mock Tests**: Exam-pattern timed bilingual tests (English + Hindi) with server-side evaluation and question-by-question review.
5. **Subject-wise Video Lectures**: Structured chapter-wise video lessons playable inside ExamSaathi (clean embed, zero distraction), with progress tracking ("Watched").
6. **Previous Year Papers (PYQs) & Official Model Papers**: Year-wise board question papers and annual BSEB Model Sets.
7. **Subjective VVI Questions (2-Mark & 5-Mark)**: Chapter-wise high-probability subjective questions with model answers, diagrams, and step-marking guidance (covering the 50% subjective portion of BSEB exams).
8. **1-Page Exam-Eve Cheat Sheets**: Quick formula sheets, chemical reactions, history timelines, and prose/poetry writer lists.
9. **Question Quality Reporting**: 1-click "Report an issue" inside tests to fix typos or answer errors quickly.

### 4.3 Point-to-Point Study Guide
- **Class 10 Guide**: Bihar Board 500-marks pattern, 50% OMR double-option rule, subject-wise scoring strategy, Regular vs Last 30 Days timetable, OMR exam hall rules, and After-10th Stream/Polytechnic career roadmap.
- **Class 12 Guide**: Theory + Practical pattern, interactive Science/Commerce/Arts scoring strategy, degree & entrance exam guide (JEE, NEET, CUET, CA, CLAT, NDA, BCECE), timetable, OMR tips, and Bihar scholarships (Student Credit Card, Kanya Utthan, NSP).

### 4.4 Bihar Board Information Hub (`/bihar-board-info`)
- Official BSEB links (admit card, dummy admit card, model papers, results).
- Admin-managed live notices feed so urgent updates appear immediately.

### 4.5 About & Dual-Purpose Contact (`/about`, `/contact`)
- **About Page**: Clear mission, offerings for students, founder note, and overview for coaching institutes.
- **Contact Page**:
  - Tab/Mode 1: **Student Help & Feedback** (bug report, note request, general help).
  - Tab/Mode 2: **Coaching / Institute Access Request** (structured onboarding form for coaching owners).

---

## 5. Non-Functional Requirements

- **Mobile-First Performance & PWA**: Fast load times on budget Android phones and 4G networks (route code-splitting + installable PWA "Add to Home Screen").
- **Bilingual Clarity**: Clean Hindi + English (Hinglish) UX tailored for BSEB learners.
- **Security**: Server-side answer checking, password hashing (BCrypt), rate limiting, role-based API protection, strict tenant isolation between coaching institutes.
- **Trust & Compliance**: Privacy Policy, Terms of Service, and clear unofficial-platform disclaimer for Bihar Board notices.
- **Default Top Scroll**: Every route navigation opens cleanly from the top of the page.
