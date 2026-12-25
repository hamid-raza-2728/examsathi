import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Compass,
  FileCheck2,
  FileText,
  FlaskConical,
  GraduationCap,
  Landmark,
  Megaphone,
  Palette,
  Target,
} from "lucide-react";

const examPatternCards = [
  {
    label: "Total Marks",
    value: "500 Marks",
    detail: "2 Language papers (100 + 100) aur 3 Stream Core subjects (300 marks). Optional/Additional subject alag hota hai.",
  },
  {
    label: "50% Objective (OMR)",
    value: "Double Options",
    detail: "Practical subjects me 70 me se 35, aur Non-Practical subjects me 100 me se koi 50 objective solve karne hote hain.",
  },
  {
    label: "Theory + Practical",
    value: "70 + 30 Split",
    detail: "Physics, Chemistry, Biology, Geography, Psychology jaise subjects me 30 marks practical; Maths/Accounts/History 100 theory.",
  },
  {
    label: "Target Score",
    value: "300+ First Div",
    detail: "First Division ke liye 60% (300+) aur Distinction ke liye har subject me 75%+. Topper zone 400+ marks hota hai.",
  },
];

const streamDetails = {
  science: {
    id: "science",
    label: "Science",
    hindi: "विज्ञान (PCM / PCB)",
    icon: FlaskConical,
    iconBox: "bg-blue-50 text-blue-700",
    activeTab: "border-blue-600 bg-blue-50/70 ring-2 ring-blue-100",
    subjects: [
      "Physics (70 Theory + 30 Practical)",
      "Chemistry (70 Theory + 30 Practical)",
      "Mathematics (100) / Biology (70 + 30)",
      "English & Hindi (100 each)",
    ],
    scoringTips: [
      "Physics me derivations, ray/wave optics diagrams aur standard formulas ki alag sheet rakho.",
      "Chemistry me Organic named reactions, NCERT conversions aur Physical chemistry numericals daily revise karo.",
      "Maths me Calculus, Matrices, Vectors aur 3D Geometry sabse high-weightage chapters hain; Biology me neat labeled diagrams banao.",
    ],
    degrees: [
      "B.Tech / B.E. (Engineering & CS)",
      "MBBS / BDS / B.Pharm / B.Sc Nursing",
      "B.Sc (Hons) / BCA / Integrated M.Sc",
    ],
    exams: ["JEE Main", "NEET UG", "CUET UG", "NDA", "BCECE"],
  },
  commerce: {
    id: "commerce",
    label: "Commerce",
    hindi: "वाणिज्य",
    icon: BriefcaseBusiness,
    iconBox: "bg-emerald-50 text-emerald-700",
    activeTab: "border-emerald-600 bg-emerald-50/70 ring-2 ring-emerald-100",
    subjects: [
      "Accountancy (100 Marks)",
      "Business Studies (100 Marks)",
      "Entrepreneurship / Economics",
      "English & Hindi (100 each)",
    ],
    scoringTips: [
      "Accountancy me Partnership, Company Accounts aur Cash Flow ke formats clean columns aur working notes ke saath banao.",
      "Business Studies me case-based aur heading-wise answers likhne se examiner full marks deta hai.",
      "Economics me clear graphs (Demand, Supply, National Income) pencil se neat draw karo aur label zaroor karo.",
    ],
    degrees: [
      "B.Com (Hons) / BBA / BMS",
      "CA (Chartered Accountant) / CS / CMA",
      "BA Economics / Banking & Finance",
    ],
    exams: ["CUET UG", "CA Foundation", "CSEET", "IPMAT", "Banking / SSC"],
  },
  arts: {
    id: "arts",
    label: "Arts / Humanities",
    hindi: "कला एवं मानविकी",
    icon: Palette,
    iconBox: "bg-indigo-50 text-indigo-700",
    activeTab: "border-indigo-600 bg-indigo-50/70 ring-2 ring-indigo-100",
    subjects: [
      "History & Political Science",
      "Geography / Economics / Sociology",
      "Psychology / Home Science",
      "English & Hindi (100 each)",
    ],
    scoringTips: [
      "History me important dates, dynasties, movements aur NCERT ke key terms ki 1-page timeline banao.",
      "Political Science aur Sociology me lambi kahani ke bajaye Introduction → 4–5 Bullet Points → Conclusion format follow karo.",
      "Geography me India/World maps aur practical file par dhyan do — yahan se easily high score milta hai.",
    ],
    degrees: [
      "BA (Hons) — History, Pol Science, Geography, Economics",
      "BA LLB (5-Year Law) & Journalism (BJMC)",
      "B.Ed / Civil Services (UPSC & BPSC) Foundation",
    ],
    exams: ["CUET UG", "CLAT (Law)", "UPSC / BPSC (Post-Grad)", "B.Ed CET"],
  },
};

const studyPlans = {
  regular: {
    title: "Regular Study Day (4 – 5 Hours Self-Study)",
    subtitle: "Board preparation ke saath future entrance foundation strong rakhne ke liye.",
    slots: [
      {
        time: "Morning (1 hr)",
        title: "Revision + Concept Recall",
        desc: "Pichhle din ke notes, formulas, named reactions ya History/Polity timelines bina dekhe recall karo.",
      },
      {
        time: "Afternoon / Evening (2 hrs)",
        title: "Core Stream Subjects",
        desc: "Apne 2 main core subjects (jaise Physics+Maths, Accounts+BST, ya History+Polity) me concepts aur numericals/writing practice karo.",
      },
      {
        time: "Night (1 hr)",
        title: "3rd Core Subject + Language",
        desc: "Teesre stream subject aur Hindi/English grammar, prose-poetry writers aur essays ko alternate days par cover karo.",
      },
      {
        time: "Sunday (2.5 hrs)",
        title: "Mock Test + PYQ Analysis",
        desc: "ExamSaathi par 1–2 timed mock tests do aur pichhle saal ke subjective questions likhkar check karo.",
      },
    ],
  },
  examMonth: {
    title: "Last 30 Days Board Sprint (6 – 8 Hours)",
    subtitle: "Full syllabus revision, OMR accuracy aur 5-mark long answers master karne ke liye.",
    slots: [
      {
        time: "Slot 1 (2 hrs)",
        title: "Previous Year Paper Practice",
        desc: "2019–2025 ke Bihar Board papers solve karo; repeated long questions aur objective patterns note karo.",
      },
      {
        time: "Slot 2 (1.5 hr)",
        title: "Timed OMR Objective Drill",
        desc: "Roz kam se kam 70–100 MCQs solve karo taaki exam me 50% objective section me 45+ marks pakke hon.",
      },
      {
        time: "Slot 3 (2.5 hrs)",
        title: "Short Notes, Diagrams & Formats",
        desc: "Hindi short notes PDFs, derivations, account formats, maps aur grammar rules ka fast revision karo.",
      },
      {
        time: "Slot 4 (1 hr)",
        title: "Long Answer Writing Polish",
        desc: "Roz 3–4 long questions (5 marks) ko structured headings aur clean presentation ke saath likho.",
      },
    ],
  },
};

const examHallTips = [
  "Shuruat ke 15 minute me pura paper scan karo aur objective section me sirf wahi 35 ya 50 sawal choose karo jin par full confidence ho.",
  "OMR sheet me Question Set Code, Roll Code aur Roll Number bilkul sahi bubble karo — ek galti result pending kar sakti hai.",
  "Long answers (5 marks) me clean headings, labeled diagrams/tables/formats aur underlined keywords use karo.",
  "Language papers (Hindi & English) ko light mat lo — 200 marks yahi se aate hain jo overall percentage ko 10–15% jump de sakte hain.",
];

const biharScholarships = [
  {
    title: "Bihar Student Credit Card Yojana",
    desc: "12th pass Bihar students ko higher studies (B.Tech, BBA, B.Com, BA, Diploma etc.) ke liye ₹4 lakh tak ka low-interest education loan support.",
  },
  {
    title: "Mukhyamantri Kanya Utthan Yojana",
    desc: "Bihar Board Inter pass unmarried girl students ko aage ki padhai ke liye state government scholarship assistance.",
  },
  {
    title: "Post-Matric & NSP Scholarships",
    desc: "Central aur State government (SC/ST/BC/EBC/Minority/Merit) scholarships ke liye official portal par result ke baad apply kiya ja sakta hai.",
  },
];

const quickTools = [
  {
    title: "Streams, Subjects & Notes",
    desc: "Science, Commerce aur Arts ke subjects aur Hindi short notes PDFs.",
    to: "/class12/bihar/subjects",
    icon: BookOpen,
  },
  {
    title: "Class 12 Mock Tests",
    desc: "Stream-wise bilingual objective mock tests timer aur score analysis ke saath.",
    to: "/class12/bihar/mock-test",
    icon: ClipboardCheck,
  },
  {
    title: "Previous Year Papers",
    desc: "Bihar Board Inter ke pichhle saalon ke question papers.",
    to: "/class12/bihar/previous-papers",
    icon: FileText,
  },
  {
    title: "Bihar Board Official Updates",
    desc: "Admit card, model papers, exam schedule aur result notices.",
    to: "/bihar-board-info",
    icon: Megaphone,
  },
];

export default function Class12Guide() {
  const [streamId, setStreamId] = useState("science");
  const [planMode, setPlanMode] = useState("regular");

  const currentStream = streamDetails[streamId];
  const StreamIcon = currentStream.icon;
  const activePlan = studyPlans[planMode];

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-slate-800">
      {/* Top Switcher Bar */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3.5 sm:px-8">
          <Link
            to="/guide"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 transition hover:text-blue-600"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All Guides
          </Link>

          <div
            className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 text-xs font-semibold"
            role="navigation"
            aria-label="Switch class guide"
          >
            <Link
              to="/guide/class10"
              className="rounded-lg px-3.5 py-1.5 text-slate-600 transition hover:text-[#172554]"
            >
              Class 10
            </Link>
            <span className="rounded-lg bg-blue-600 px-3.5 py-1.5 text-white shadow-sm">
              Class 12
            </span>
          </div>
        </div>
      </div>

      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-[#172554] via-blue-900 to-blue-700 px-4 py-9 text-white sm:px-8 sm:py-12 md:py-14">
        <div className="mx-auto max-w-6xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-blue-100">
            <Award size={14} aria-hidden="true" />
            Bihar Board · Class 12 Intermediate Guide
          </span>

          <h1 className="mt-4 max-w-3xl text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
            Class 12 Board Strategy, Stream Roadmap & Career Guide
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
            Science, Commerce aur Arts ke students ke liye Bihar Board exam
            pattern, stream-wise high-scoring tips, practical timetable aur 12th
            ke baad college, entrance exams aur scholarships ki clear jaankari.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/class12/bihar/subjects"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#172554] transition hover:bg-blue-50"
            >
              Streams & Subjects
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link
              to="/class12/bihar/mock-test"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              Start Mock Test
            </Link>
            <Link
              to="/class12/bihar/previous-papers"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-2.5 text-sm font-semibold text-blue-100 transition hover:bg-white/10 hover:text-white"
            >
              Previous Year Papers
            </Link>
          </div>
        </div>
      </section>

      {/* 1. Bihar Board Class 12 Exam Pattern */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-11">
        <div className="mb-7 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
            <FileCheck2 size={20} aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              Know The Pattern
            </p>
            <h2 className="text-2xl font-bold text-[#172554]">
              Bihar Board Class 12 Exam Pattern
            </h2>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {examPatternCards.map((card) => (
            <div
              key={card.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                {card.label}
              </p>
              <p className="mt-2 text-xl font-extrabold text-[#172554]">
                {card.value}
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {card.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Interactive Stream Roadmap */}
      <section className="border-y border-slate-200 bg-white px-4 py-8 sm:px-8 sm:py-11">
        <div className="mx-auto max-w-6xl">
          <div className="mb-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              Stream-Wise Guidance
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#172554] sm:text-3xl">
              Apni Stream Select Karo
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Har stream ke core subjects, board scoring tips, degrees aur
              entrance exams ek jagah dekho.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {Object.values(streamDetails).map((item) => {
              const Icon = item.icon;
              const isActive = item.id === streamId;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setStreamId(item.id)}
                  aria-pressed={isActive}
                  className={`flex items-center gap-3.5 rounded-2xl border p-4 text-left transition cursor-pointer ${
                    isActive
                      ? item.activeTab
                      : "border-slate-200 bg-white hover:border-blue-300 hover:shadow-sm"
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.iconBox}`}
                  >
                    <Icon size={21} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#172554]">{item.label}</h3>
                    <p className="text-xs text-slate-500">{item.hindi}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Stream Panel */}
          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/60">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-5">
              <div className="flex items-center gap-3.5">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${currentStream.iconBox}`}
                >
                  <StreamIcon size={24} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#172554]">
                    {currentStream.label}{" "}
                    <span className="text-sm font-medium text-slate-500">
                      ({currentStream.hindi})
                    </span>
                  </h3>
                  <p className="text-xs text-slate-500">
                    Board preparation strategy + post-12th opportunities
                  </p>
                </div>
              </div>

              <Link
                to="/class12/bihar/mock-test"
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
              >
                Practice {currentStream.label} Mock Tests
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-6 p-6 lg:grid-cols-3">
              {/* Subjects & Scoring Tips */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-2">
                <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#172554]">
                  <Target
                    size={16}
                    className="text-blue-600"
                    aria-hidden="true"
                  />
                  Board Exam Scoring Tips ({currentStream.label})
                </h4>

                <ul className="mt-3.5 space-y-2.5">
                  {currentStream.scoringTips.map((tip) => (
                    <li
                      key={tip}
                      className="flex items-start gap-2.5 text-sm leading-6 text-slate-700"
                    >
                      <CheckCircle2
                        size={16}
                        className="mt-1 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Core Subjects
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {currentStream.subjects.map((subj) => (
                      <span
                        key={subj}
                        className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-800"
                      >
                        {subj}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Degrees & Entrance Exams */}
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#172554]">
                  <GraduationCap
                    size={16}
                    className="text-indigo-600"
                    aria-hidden="true"
                  />
                  After 12th Degrees
                </h4>

                <ul className="mt-3 space-y-2">
                  {currentStream.degrees.map((degree) => (
                    <li
                      key={degree}
                      className="flex items-start gap-2 text-sm text-slate-700"
                    >
                      <CheckCircle2
                        size={15}
                        className="mt-0.5 shrink-0 text-blue-600"
                        aria-hidden="true"
                      />
                      <span>{degree}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-500">
                    <Compass
                      size={14}
                      className="text-indigo-600"
                      aria-hidden="true"
                    />
                    Key Entrance Exams
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {currentStream.exams.map((exam) => (
                      <span
                        key={exam}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700"
                      >
                        {exam}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Study Plan + Exam Hall Tips */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-11">
        <div className="grid gap-8 lg:grid-cols-5">
          {/* Study Routine (3 cols) */}
          <div className="lg:col-span-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                  Practical Timetable
                </p>
                <h2 className="mt-1 text-2xl font-bold text-[#172554]">
                  Daily Study Plan
                </h2>
              </div>

              <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setPlanMode("regular")}
                  className={`rounded-lg px-3 py-1.5 transition cursor-pointer ${
                    planMode === "regular"
                      ? "bg-blue-600 text-white"
                      : "text-slate-600 hover:text-[#172554]"
                  }`}
                >
                  Regular Day
                </button>
                <button
                  type="button"
                  onClick={() => setPlanMode("examMonth")}
                  className={`rounded-lg px-3 py-1.5 transition cursor-pointer ${
                    planMode === "examMonth"
                      ? "bg-blue-600 text-white"
                      : "text-slate-600 hover:text-[#172554]"
                  }`}
                >
                  Last 30 Days
                </button>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-start gap-3 border-b border-slate-100 pb-4">
                <CalendarClock
                  size={20}
                  className="mt-0.5 shrink-0 text-blue-600"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-bold text-[#172554]">
                    {activePlan.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-500">
                    {activePlan.subtitle}
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-3.5">
                {activePlan.slots.map((slot) => (
                  <div
                    key={slot.time}
                    className="flex gap-3.5 rounded-xl border border-slate-100 bg-slate-50/70 p-4"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                      <Clock size={18} aria-hidden="true" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold uppercase tracking-wide text-blue-700">
                          {slot.time}
                        </span>
                        <span className="text-slate-300">•</span>
                        <h4 className="text-sm font-bold text-[#172554]">
                          {slot.title}
                        </h4>
                      </div>
                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        {slot.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Exam Hall & OMR Tips (2 cols) */}
          <div className="lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              Score Extra Marks
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#172554]">
              OMR & Exam Hall Tips
            </h2>

            <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-2.5 text-sm font-bold text-[#172554]">
                <Target size={18} className="text-blue-600" aria-hidden="true" />
                Inter Copy me Marks Kaise Badhayein
              </div>

              <ul className="mt-4 space-y-3.5">
                {examHallTips.map((tip, idx) => (
                  <li
                    key={tip}
                    className="flex items-start gap-3 text-sm leading-6 text-slate-700"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-700">
                      {idx + 1}
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-xl bg-blue-50 p-4 text-sm text-blue-950">
                <p className="font-bold">3-Step Golden Revision Rule:</p>
                <p className="mt-1 text-xs leading-5 text-blue-800">
                  1. Short notes & formulas revise karo → 2. Previous Year
                  Questions practice karo → 3. Timed OMR Mock Test dekar apni
                  speed aur accuracy improve karo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Bihar Scholarships & Higher-Study Support */}
      <section className="border-y border-slate-200 bg-white px-4 py-8 sm:px-8 sm:py-11">
        <div className="mx-auto max-w-6xl">
          <div className="mb-7 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <Landmark size={20} aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700">
                Financial & College Support
              </p>
              <h2 className="text-2xl font-bold text-[#172554]">
                12th Ke Baad Major Bihar Scholarships
              </h2>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {biharScholarships.map((scheme) => (
              <div
                key={scheme.title}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5"
              >
                <h3 className="font-bold text-[#172554]">{scheme.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {scheme.desc}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-4 text-xs text-slate-500">
            Note: Latest eligibility criteria aur application dates ke liye
            hamesha official Bihar government aur NSP portals par check karein.
          </p>
        </div>
      </section>

      {/* 5. Real ExamSaathi Study Tools */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-11">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
            Start Practicing Now
          </p>
          <h2 className="mt-1 text-2xl font-bold text-[#172554]">
            Class 12 Study Tools on ExamSaathi
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {quickTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.title}
                to={tool.to}
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-bold text-[#172554]">{tool.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-600">
                  {tool.desc}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-blue-600">
                  Open
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
