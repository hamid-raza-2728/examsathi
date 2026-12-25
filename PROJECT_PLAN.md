# ExamSaathi — Master Project Plan & AI Task Board

> **Is ek file me sab kuch set hai.**  
> Aapko Jira, Trello ya koi extra tool seekhne ki zaroorat nahi hai.  
> Jab bhi koi naya kaam karwana ho, bas AI ko bolo:  
> **`"PROJECT_PLAN.md padho aur T-01 complete karo"`** (ya **`"Next pending task complete karo"`**).

---

## 1. Website Vision (ExamSaathi Kya Banega)

### A. Student Journey
1. Student website par aaye → **Login / Sign Up** kare (Forgot Password option ke saath).
2. Apni **Class select** kare (**Class 10** ya **Class 12 → Science / Commerce / Arts**) — ye uske account me save ho jaye.
3. Uske baad usko apne **Personalized Dashboard** par apni class ki **har cheez** ek jagah mile:
   - **Subject-wise Notes** (Downloadable PDFs)
   - **Chapter-wise Short Notes** (Quick revision points, formulas, dates)
   - **Full-Length Mock Tests** (Bilingual Hindi + English, Timer, Score & Review)
   - **Chapter-wise Objective Tests** (30 questions per chapter)
   - **Subjective VVI Questions** (2-Mark & 5-Mark important questions + model answers)
   - **Subject-wise Video Lectures** (Chapter-wise clean embedded video player)
   - **Previous Year Papers (PYQs) & Official Model Papers**
   - **Point-to-Point Study Guide** (Exam pattern, scoring strategy, daily timetable, OMR tips, career & scholarships)
   - **Bihar Board Information Hub** (Admit card, results, notices, official links)
   - **About Website** & **Contact Us**

### B. Coaching / Institute Partner System
1. Jo log **coaching ya institute chalate hain**, wo **Contact Page** se website access ke liye request bhej sakein.
2. **Aap (Super Admin)** unki request check karke **Approve** karein aur unhe Institute Account access dein.
3. **Institute Owner** apne dashboard me login karke:
   - Apne **Batches** bana sake (har batch ka ek unique **Join Code** milega)
   - Apne **PDF Notes, Short Notes, Video Links, Custom Tests aur Announcements** upload kar sake
   - Apne students ko **Join Code** de sake
4. Coaching ke students wo **Join Code** daalkar **ExamSaathi ke andar hi apni coaching ke private resources** dekh sakein (ek coaching ka data sirf usi ke students ko dikhega).

---

## 2. Master Task Board (Ek Hi Jagah Saara Tracking)

Status key: `[x]` Done | `[ ]` Pending (AI se karwana hai)

### Already Completed (Foundation)
- [x] **T-00a** — Basic React 19 + Vite + Tailwind CSS v4 frontend & Spring Boot + MySQL backend setup
- [x] **T-00b** — Full Mock Tests & Chapter-wise Objective Tests (Class 10 & 12, bilingual)
- [x] **T-00c** — Subject-wise Hindi Short Notes PDFs & Previous Year Papers (PYQs)
- [x] **T-00d** — Global default scroll-to-top across entire website
- [x] **T-00e** — Redesigned Guide Class Selection + Point-to-Point Class 10 & Class 12 Guides
- [x] **T-00f** — About page, Bihar Board Info page, Basic Login/Signup/Profile
- [x] **T-00g** — Redesigned Mock Test & Chapter Test Result UI (`MockTestResult.jsx`: circular score gauge, performance badge, stacked bar, Mistakes filter, EN/HI toggle & collapsible Question Map)
- [x] **T-00h** — Mobile & Section Spacing Polish (fixed nested `WhyExamSaathi` padding inside `StudyPaths`, tightened excessive mobile paddings & overflowing floating badges across Hero, ClassPageLayout, StudyChecklist, Guides, About, Contact & Footer)

---

### Phase 1 — Student Login, Class Save & Personal Dashboard
- [x] **T-01** — **Save Class & Stream in User Account**: Backend (`AppUser`, `RegisterRequest`, `UpdateProfileRequest`, `UserResponse`, `AuthService`, `AuthServiceTest`) + Frontend (`AuthContext`, `Register`, `Profile`) me `studentClass` (10/12) aur `stream` (Science/Commerce/Arts) save karna.
- [x] **T-02** — **Post-Login Class Selection + Personal Dashboard (`/dashboard`)**: Login/Signup ke baad student ko guided Class & Stream setup dikhana aur ek clean Dashboard (`Dashboard.jsx`) jahan uski class ke saare modules (Short Notes, Chapter Tests, Full Tests, PYQs, Guide, Bihar Board Info, Subjects strip, Recent Test Performance) + Board Exam Countdown ek click me milen.
- [ ] **T-03** — **Forgot Password & Account Recovery**: Forgot Password / Reset Password flow add karna (BCrypt password hashing backend me already active hai).

### Phase 2 — Complete Study Content (Notes, Videos, Subjective VVI)
- [x] **T-04** — **Chapter-wise Short Notes**: Class 10 (7 subjects) aur Class 12 (14 subjects) ke har chapter ke exam-focused short notes (`ChapterNotes.jsx`), chapter revision tracker, print option, Quick VVI Q&A self-check mode aur direct Chapter Test links.
- [ ] **T-05** — **Subject-wise Video Lectures Hub**: Har class aur subject ke chapter-wise video lectures page banana (clean embedded player + "Watched" progress mark).
- [ ] **T-06** — **Unified Subject Page**: Kisi bhi subject (e.g., Class 10 Science) par click karne par tabs dikhein: `Short Notes` | `Subject PDF` | `Videos` | `Chapter Tests` | `Full Mock Test` | `PYQs`.
- [ ] **T-07** — **Subjective VVI Questions (2-Mark & 5-Mark) + Official Model Papers**: Bihar Board ke 50% subjective paper ke liye chapter-wise important short/long questions with model answers + BSEB model papers.
- [ ] **T-08** — **Report Wrong Question Button**: Mock test aur result screen me 1-click "Report Issue" button taaki koi typo/galti turant fix ho sake.

### Phase 3 — Coaching Contact Form & Live Bihar Board Notices
- [x] **T-09** — **Multi-Role Contact Page (`/contact`)**: 3 dedicated tabs — *(1) Student Support*, *(2) Teacher / Educator Collaboration*, aur *(3) Coaching / Institute Access Request* — structured backend fields (`inquiryType`, `phone`, `organizationName`, `cityDistrict`, `classesSubjects`, `approxStudents`) + admin list endpoint & unit tests.
- [ ] **T-10** — **Live Bihar Board Notice Management**: Backend endpoint + Admin form taaki aap naye BSEB notices (Admit Card, Result, Model Paper) bina code badle publish kar sakein.

### Phase 4 — Coaching & Institute Partner Portal (B2B Access)
- [ ] **T-11** — **Roles Setup (`STUDENT`, `INSTITUTE_ADMIN`, `SUPER_ADMIN`)**: Backend aur Frontend me secure role-based access control lagana.
- [ ] **T-12** — **Super Admin Panel (`/admin`)**: Aapke liye dashboard jahan aap Coaching Requests dekh sakein, Approve/Reject kar sakein, aur active institutes manage kar sakein.
- [ ] **T-13** — **Institute Dashboard (`/institute`)**: Approved coaching owners ke liye dashboard — Batch create karna (auto Join Code), PDF Notes / Short Notes / Video Links / Announcements upload karna, aur students list dekhna.
- [ ] **T-14** — **Student "My Coaching" Section**: Student apne coaching ka Join Code enter kare aur us coaching ke private notes, videos aur announcements access kar sake (strict privacy: ek coaching ka material sirf usi ke students ko dikhe).
- [ ] **T-15** — **Institute Custom MCQ Tests & Batch Ranklist**: Coaching teachers apne custom tests bana sakein aur batch ke students ka leaderboard dekh sakein.

### Phase 5 — Launch, Mobile App Feel & Production Polish
- [ ] **T-16** — **Weak-Chapter Analytics & Mistake Notebook**: Student ko batana ki kis chapter me zyada galtiyan ho rahi hain + bookmark/mistake notebook.
- [ ] **T-17** — **Cloud Storage (Cloudflare R2 / AWS S3) for PDFs**: Coaching aur admin ke uploaded PDFs ko safe cloud storage par rakhna.
- [ ] **T-18** — **PWA ("Add to Home Screen") + Performance Speedup**: Route code-splitting + PWA setup taaki mobile par app jaisa fast chale.
- [ ] **T-19** — **Legal & Trust Pages**: Privacy Policy, Terms of Service, aur Disclaimer pages add karna.
- [ ] **T-20** — **GitHub Actions CI + Automated DB Backups + Monitoring**: Har code update par automatic lint/build/test check aur daily MySQL backup setup.

---

## 3. AI Se Kaam Kaise Karwana Hai (Simple Prompts)

Aapko koi coding command yaad rakhne ki zaroorat nahi hai. Bas neeche jaise simple message bhej dena:

- **Agla feature banwana ho:**  
  `"PROJECT_PLAN.md dekho aur T-01 implement kar do."`
- **Koi bug dikhe toh:**  
  `"Mock test page par ye problem aa rahi hai: [problem likho]. Isko fix karo aur build check karo."`
- **Status jaanna ho:**  
  `"PROJECT_PLAN.md ke hisaab se abhi tak kya ban chuka hai aur agla best task kaunsa hai?"`
- **GitHub par push karna ho:**  
  `"Aaj ke saare changes commit karke GitHub par push karne ke ready kar do aur CHANGELOG.md update kar do."`

---

## 4. Detailed Reference Docs (AI Automatically Padh Lega)

Aapko inhe manually padhne ki zaroorat nahi hai — ye AI ke reference ke liye repo me organized hain:
- Product Details: [`docs/PRD.md`](./docs/PRD.md)
- Coaching Portal Database & API Blueprint: [`docs/INSTITUTE_PORTAL_DESIGN.md`](./docs/INSTITUTE_PORTAL_DESIGN.md)
- System Architecture & Security Rules: [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md)
- Full Roadmap: [`ROADMAP.md`](./ROADMAP.md)
- Change History: [`CHANGELOG.md`](./CHANGELOG.md)
