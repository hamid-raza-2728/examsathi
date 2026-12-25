# Changelog

All notable changes to **ExamSaathi** are documented in this file.

---

## [Unreleased]

### Added
- **Class & Stream Persistence (`T-01`)**: Added `stream` support to `AppUser`, `RegisterRequest`, `UpdateProfileRequest`, `UserResponse`, `AuthService`, `AuthServiceTest`, `AuthContext`, `Register.jsx`, and `Profile.jsx`.
- **Personalized Student Dashboard (`T-02`)**: Added `/dashboard` (`Dashboard.jsx`) with guided post-login Class 10 / Class 12 + Stream onboarding, Bihar Board exam countdown, 1-click access to all class resources, personalized subject strip (Short Notes / 30-Q Tests / PDFs), recent test performance summary, and NavBar quick link.
- **Multi-Role Contact Us (`T-09`)**: Upgraded `ContactUs.jsx` and backend `/api/contact` (`ContactMessage`, `ContactRequest`, `ContactController`, `ContactControllerTest`) with dedicated tabs and structured fields for **Students**, **Teachers / Educators**, and **Coaching / Institutes**, plus admin-protected `GET /api/contact` filtering.
- **Chapter-wise Short Notes (`T-04`)**: Added `ChapterNotes.jsx` (`/class10/bihar/short-notes/:subject`, `/class12/bihar/short-notes/:subject`) covering all 21 subjects (105 chapters) with chapter navigator, search, local revision progress tracker, print support, bilingual Quick VVI Q&A self-check mode, and direct links from `Subjects.jsx` & `ChapterTests.jsx`.
- Global `ScrollToTop` route handler (`examsaathi-frontend/src/components/ScrollToTop.jsx`) and `history.scrollRestoration = "manual"` so every page starts at the top by default.
- Professional project documentation suite: root `PROJECT_PLAN.md`, `AGENTS.md`, `README.md`, `ROADMAP.md`, `docs/PRD.md`, `docs/INSTITUTE_PORTAL_DESIGN.md`, `docs/ARCHITECTURE.md`, `CONTRIBUTING.md`, `SECURITY.md`, and `.github/` issue/PR templates (with Mobile & Desktop screenshot sections).

### Changed
- **Mobile & Section Spacing Audit (`T-00h`)**: Fixed double-nested `<section>` padding between `StudyPaths.jsx` and `WhyExamSaathi.jsx`, hid overflowing negative-offset floating badges on narrow mobile screens (`Hero.jsx`, `ClassPageLayout.jsx`), and tightened excessive mobile vertical paddings across Home, Class pages, Guides, About, Contact, SelectBoard, and Footer.
- **Redesigned Test Result UI (`T-00g`)**: Rebuilt `MockTestResult.jsx` with a navy/blue hero score banner, circular SVG score gauge, performance level badge, stacked visual breakdown bar, Wrong/Correct/Skipped filters, EN/HI language switcher, collapsible Question Map, and crisp comparison cards.
- Redesigned **Guide** class selection (`Guide.jsx`) with clean ExamSaathi styling, fixed broken dynamic Tailwind classes, and added feature preview cards.
- Upgraded **Class 10 Guide** (`Class10Guide.jsx`, `AfterClass10.jsx`) and **Class 12 Guide** (`Class12Guide.jsx`) with Bihar Board exam pattern cards, subject/stream scoring strategies, Regular vs Last-30-Days study plans, OMR exam hall tips, career roadmaps, and Bihar scholarship info; removed bloated/placeholder sections.
- Updated Footer and QuickAccess "Back to top" actions to scroll smoothly to top on the current page.

---

## [1.0.0] — Initial Platform Foundation

### Added
- Bihar Board Class 10 & Class 12 subject navigation and Quick Access layout.
- Bilingual (English + Hindi) Full-Length Mock Tests and 30-question Chapter-wise Tests with timer and question-by-question result review.
- Downloadable Hindi Short Notes PDFs for Class 10 & Class 12 subjects.
- Previous Year Papers (PYQs) by year and subject.
- Bihar Board Information page, About page, Contact page, and Student Auth + Profile with attempt history.
- Spring Boot + MySQL backend API with seeded question banks and server-side evaluation.
