import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Calculator,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileCheck2,
  FileText,
  FlaskConical,
  Globe,
  Languages,
  Megaphone,
  Target,
} from "lucide-react";
import AfterClass10 from "./AfterClass10";

const examPatternCards = [
  {
    label: "Total Marks",
    value: "500 Marks",
    detail: "5 main subjects (100 marks each). English exam compulsory hai par uske marks aggregate me count nahi hote.",
  },
  {
    label: "50% Objective (OMR)",
    value: "Double Options",
    detail: "Maths/Languages me 100 me se koi 50, aur Science/SST me 80 me se koi 40 objective solve karne hote hain.",
  },
  {
    label: "Theory + Practical",
    value: "80 + 20 Split",
    detail: "Science aur Social Science me 80 theory + 20 practical marks hote hain; baaki subjects 100 marks theory ke hote hain.",
  },
  {
    label: "Target Score",
    value: "300+ First Div",
    detail: "Passing: 30% per subject. First Division: 300+ (60%). Topper zone: 400+ marks (80%+) with clean OMR accuracy.",
  },
];

const subjectStrategies = [
  {
    name: "Mathematics",
    icon: Calculator,
    iconBg: "bg-blue-50 text-blue-700",
    focus: "NCERT/BTBC Examples + Formula Sheet",
    tips: [
      "Trigonometry, Algebra, Coordinate Geometry aur Statistics se sabse zyada direct questions aate hain.",
      "Har din kam se kam 15–20 questions khud solve karo; sirf solution dekhne se speed nahi banti.",
      "5-mark ke theorem (Thales, Pythagoras) aur graph question ki writing practice zaroor karo.",
    ],
  },
  {
    name: "Science (Phy, Chem, Bio)",
    icon: FlaskConical,
    iconBg: "bg-emerald-50 text-emerald-700",
    focus: "Balanced Equations + Neat Diagrams",
    tips: [
      "Physics me Light aur Electricity ke numericals aur SI units yaad rakho.",
      "Chemistry me chemical reactions, pH scale aur periodic trends ke short notes banao.",
      "Biology me labeled diagrams (Heart, Nephron, Neuron) banane se full marks milte hain.",
    ],
  },
  {
    name: "Social Science",
    icon: Globe,
    iconBg: "bg-amber-50 text-amber-700",
    focus: "Point-wise Answers + Dates & Maps",
    tips: [
      "History ke important years, movements aur leaders ka ek 1-page timeline banao.",
      "Geography aur Civics me lambe paragraphs ke bajaye 3–5 clear bullet points me likho.",
      "Pichhle 5 saal ke PYQs se objective questions bahut repeat hote hain — unhe miss mat karo.",
    ],
  },
  {
    name: "Hindi, Sanskrit, Urdu & English",
    icon: Languages,
    iconBg: "bg-indigo-50 text-indigo-700",
    focus: "Grammar + Writing Formats = Easy 85+",
    tips: [
      "Letter, Application, Essay aur Unseen Passage ka sahi format seekho — yahan guaranteed marks milte hain.",
      "Chapter aur Writer/Poet ke naam ki list yaad rakho (OMR me direct 8–10 questions aate hain).",
      "Grammar (Sandhi, Samas, Tense, Voice) ke daily 15 MCQs practice karo.",
    ],
  },
];

const studyPlans = {
  regular: {
    title: "Regular School Day (3.5 – 4 Hours Self-Study)",
    subtitle: "School aur coaching ke saath daily consistent preparation ke liye.",
    slots: [
      {
        time: "Morning (45 min)",
        title: "Quick Revision & Formulas",
        desc: "Kal jo padha uska revision karo + Maths formulas / Science definitions / Writer names dekho.",
      },
      {
        time: "Evening (1.5 hr)",
        title: "Maths & Science Practice",
        desc: "Roz Maths ke 15–20 sawal solve karo aur Science ka 1 topic samajhkar short notes banao.",
      },
      {
        time: "Night (1 hr)",
        title: "Social Science / Languages",
        desc: "Alternate days par SST aur Hindi/Sanskrit/English padho aur 2–3 subjective answers likhkar practice karo.",
      },
      {
        time: "Sunday (2 hrs)",
        title: "Weekly Mock Test + Mistake Review",
        desc: "ExamSaathi par 1 subject ka timed mock test do aur galat questions ko alag copy me note karo.",
      },
    ],
  },
  examMonth: {
    title: "Last 30 Days Exam-Mode Plan (6 – 7 Hours)",
    subtitle: "Board exam se pehle revision, PYQs aur OMR speed boost karne ke liye.",
    slots: [
      {
        time: "Slot 1 (2 hrs)",
        title: "Previous Year Paper (Timed)",
        desc: "Roz ek saal ka Bihar Board question paper 3 ghante ya half-paper timing ke saath solve karo.",
      },
      {
        time: "Slot 2 (1.5 hr)",
        title: "OMR Objective Drill (100 MCQs)",
        desc: "Chapter-wise ya full mock tests do taaki 50 objective questions 35–40 minutes me 90%+ accuracy se solve hon.",
      },
      {
        time: "Slot 3 (2 hrs)",
        title: "Short Notes & Weak Chapters",
        desc: "Naye bade chapters start mat karo; important short notes PDFs, formulas aur diagrams revise karo.",
      },
      {
        time: "Slot 4 (1 hr)",
        title: "Answer Writing & Neatness Check",
        desc: "Long answers (5 marks) ko headings, diagrams aur clean handwriting ke saath likhne ki practice karo.",
      },
    ],
  },
};

const examHallTips = [
  "Shuruat ke 15 minute Cool-off Time me pura paper padhkar wahi 50 objective mark karo jin par 100% confidence ho.",
  "OMR sheet me roll code, roll number aur question set code dhyan se bharo; bubble pura aur dark fill karo.",
  "Subjective answers me har question number clearly likho, important keywords underline karo aur har answer ke baad 2 lines chhodo.",
  "Kisi ek tough sawal par 10 minute waste mat karo — aage badho aur end me bache time me attempt karo.",
];

const quickTools = [
  {
    title: "Subjects & Hindi Notes PDFs",
    desc: "Har subject ke chapter-wise tests aur downloadable Hindi short notes.",
    to: "/class10/bihar/subjects",
    icon: BookOpen,
  },
  {
    title: "Class 10 Mock Tests",
    desc: "Bilingual (English + Hindi) timer-based objective practice tests.",
    to: "/class10/bihar/mock-test",
    icon: ClipboardCheck,
  },
  {
    title: "Previous Year Papers",
    desc: "Bihar Board ke pichhle saalon ke real question papers dekho.",
    to: "/class10/bihar/previous-papers",
    icon: FileText,
  },
  {
    title: "Bihar Board Official Updates",
    desc: "Admit card, model paper, timetable aur result updates.",
    to: "/bihar-board-info",
    icon: Megaphone,
  },
];

function Class10Guide() {
  const [planMode, setPlanMode] = useState("regular");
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
            <span className="rounded-lg bg-blue-600 px-3.5 py-1.5 text-white shadow-sm">
              Class 10
            </span>
            <Link
              to="/guide/class12"
              className="rounded-lg px-3.5 py-1.5 text-slate-600 transition hover:text-[#172554]"
            >
              Class 12
            </Link>
          </div>
        </div>
      </div>

      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-[#172554] via-blue-900 to-blue-700 px-4 py-9 text-white sm:px-8 sm:py-12 md:py-14">
        <div className="mx-auto max-w-6xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-blue-100">
            <Award size={14} aria-hidden="true" />
            Bihar Board · Class 10 Matric Guide
          </span>

          <h1 className="mt-4 max-w-3xl text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
            Class 10 Board Exam Smart Strategy & Roadmap
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
            Bihar Board Matric me 400+ score karne ke liye zaroori exam pattern,
            subject-wise scoring tips, practical daily timetable aur 10th ke baad
            sahi stream choose karne ka complete guide.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/class10/bihar/subjects"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#172554] transition hover:bg-blue-50"
            >
              Subjects & Notes
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link
              to="/class10/bihar/mock-test"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              Start Mock Test
            </Link>
            <Link
              to="/class10/bihar/previous-papers"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-2.5 text-sm font-semibold text-blue-100 transition hover:bg-white/10 hover:text-white"
            >
              Previous Year Papers
            </Link>
          </div>
        </div>
      </section>

      {/* 1. Bihar Board Exam Pattern */}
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
              Bihar Board Class 10 Exam Pattern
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

      {/* 2. Subject-wise Smart Strategy */}
      <section className="border-y border-slate-200 bg-white px-4 py-8 sm:px-8 sm:py-11">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                High-Scoring Approach
              </p>
              <h2 className="mt-1 text-2xl font-bold text-[#172554] sm:text-3xl">
                Subject-Wise Taiyari Kaise Karein?
              </h2>
            </div>
            <Link
              to="/class10/bihar/subjects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              Open Class 10 Subjects
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {subjectStrategies.map((subject) => {
              const Icon = subject.icon;
              return (
                <div
                  key={subject.name}
                  className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6"
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${subject.iconBg}`}
                    >
                      <Icon size={22} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#172554]">
                        {subject.name}
                      </h3>
                      <p className="text-xs font-semibold text-blue-700">
                        Focus: {subject.focus}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2.5">
                    {subject.tips.map((tip) => (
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
                </div>
              );
            })}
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

          {/* Exam Hall & OMR Checklist (2 cols) */}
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
                Board Copy me Marks Kaise Badhayein
              </div>

              <ul className="mt-4 space-y-3.5">
                {examHallTips.map((tip, idx) => (
                  <li key={tip} className="flex items-start gap-3 text-sm leading-6 text-slate-700">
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
                  1. Short notes se concept revise karo → 2. Previous Year
                  Questions dekho → 3. Timed OMR Mock Test dekar apni mistakes
                  fix karo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. After Class 10 Stream & Career Guide */}
      <div className="border-t border-slate-200 bg-white">
        <AfterClass10 />
      </div>

      {/* 5. Real ExamSaathi Study Tools */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-11">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
            Start Practicing Now
          </p>
          <h2 className="mt-1 text-2xl font-bold text-[#172554]">
            Class 10 Study Tools on ExamSaathi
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

export default Class10Guide;
