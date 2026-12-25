import { useEffect, useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import {
  ArrowRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Download,
  FileText,
  FlaskConical,
  GraduationCap,
  Megaphone,
  MessageSquare,
  Palette,
  RefreshCw,
  TrendingUp,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import class10Subjects from "../data/class10/subjects";
import class12Streams from "../data/class12/streams";

const STREAM_CARDS = [
  {
    id: "science",
    label: "Science",
    hindi: "विज्ञान (PCM / PCB)",
    icon: FlaskConical,
    iconBg: "bg-blue-50 text-blue-700",
  },
  {
    id: "commerce",
    label: "Commerce",
    hindi: "वाणिज्य",
    icon: BriefcaseBusiness,
    iconBg: "bg-emerald-50 text-emerald-700",
  },
  {
    id: "arts",
    label: "Arts / Humanities",
    hindi: "कला एवं मानविकी",
    icon: Palette,
    iconBg: "bg-indigo-50 text-indigo-700",
  },
];

function getExamCountdownDays(classNumber) {
  const now = new Date();
  const examMonth = 1; // February (0-indexed)
  const examDay = classNumber === "12" ? 1 : 15;
  let target = new Date(now.getFullYear(), examMonth, examDay);
  if (target <= now) {
    target = new Date(now.getFullYear() + 1, examMonth, examDay);
  }
  const diffMs = target.getTime() - now.getTime();
  return {
    days: Math.max(1, Math.ceil(diffMs / (1000 * 60 * 60 * 24))),
    year: target.getFullYear(),
  };
}

function formatShortDate(value) {
  if (!value) return "-";
  const d = new Date(value);
  return Number.isNaN(d.getTime())
    ? "-"
    : d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

export default function Dashboard() {
  const { user, isLoggedIn, authLoading, updateProfile, fetchMyAttempts } = useAuth();
  const location = useLocation();

  const [editingClass, setEditingClass] = useState(false);
  const [selectedClass, setSelectedClass] = useState(() => user?.studentClass || "10");
  const [selectedStream, setSelectedStream] = useState(() => user?.stream || "science");
  const [savingClass, setSavingClass] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [attempts, setAttempts] = useState([]);

  useEffect(() => {
    if (!isLoggedIn) return;
    let cancelled = false;
    fetchMyAttempts()
      .then((data) => {
        if (!cancelled) setAttempts(data || []);
      })
      .catch(() => {
        if (!cancelled) setAttempts([]);
      });
    return () => {
      cancelled = true;
    };
  }, [fetchMyAttempts, isLoggedIn]);

  if (authLoading) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center bg-[#F8FAFC]">
        <p className="text-sm font-semibold text-slate-600">Loading your dashboard...</p>
      </main>
    );
  }

  if (!isLoggedIn) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  const hasValidSetup =
    user.studentClass === "10" ||
    (user.studentClass === "12" && Boolean(user.stream));

  const showOnboarding = !hasValidSetup || editingClass;

  const handleSaveClassSetup = async (event) => {
    event.preventDefault();
    setSaveError("");
    if (selectedClass === "12" && !selectedStream) {
      setSaveError("Please Class 12 ke liye apni stream choose karein.");
      return;
    }

    setSavingClass(true);
    try {
      await updateProfile({
        name: user.name,
        studentClass: selectedClass,
        stream: selectedClass === "12" ? selectedStream : null,
        board: user.board || "Bihar Board",
        phone: user.phone || null,
      });
      setEditingClass(false);
    } catch (err) {
      setSaveError(err.message || "Class save nahi ho paayi. Please dobara try karein.");
    } finally {
      setSavingClass(false);
    }
  };

  if (showOnboarding) {
    return (
      <main className="min-h-[75vh] bg-[#F8FAFC] px-4 py-8 sm:px-6 sm:py-12">
        <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-700">
            <GraduationCap size={14} aria-hidden="true" />
            Step 1 · Personalize ExamSaathi
          </span>

          <h1 className="mt-4 text-2xl font-extrabold text-[#172554] sm:text-3xl">
            Namaste {user.name}! Apni Class Select Karo
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Ek baar apni class save kar lo — uske baad aapko aapki class ke saare
            Short Notes, Chapter Tests, Full Mock Tests, PYQs aur Study Guide ek
            hi dashboard par milenge.
          </p>

          {saveError && (
            <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {saveError}
            </div>
          )}

          <form onSubmit={handleSaveClassSetup} className="mt-6 space-y-6">
            <div>
              <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                Choose Your Class (Bihar Board)
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  {
                    id: "10",
                    title: "Class 10 (Matric)",
                    desc: "Maths, Science, SST, Hindi, English, Sanskrit, Urdu",
                  },
                  {
                    id: "12",
                    title: "Class 12 (Intermediate)",
                    desc: "Science, Commerce ya Arts stream ke saare subjects",
                  },
                ].map((opt) => {
                  const active = selectedClass === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedClass(opt.id)}
                      className={`rounded-2xl border p-4 text-left transition cursor-pointer ${
                        active
                          ? "border-blue-600 bg-blue-50/70 ring-2 ring-blue-100"
                          : "border-slate-200 bg-white hover:border-blue-300"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#172554]">{opt.title}</span>
                        {active && (
                          <CheckCircle2 size={18} className="text-blue-600" aria-hidden="true" />
                        )}
                      </div>
                      <p className="mt-1.5 text-xs leading-5 text-slate-600">
                        {opt.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {selectedClass === "12" && (
              <div>
                <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Choose Your Class 12 Stream
                </p>
                <div className="grid gap-3 sm:grid-cols-3">
                  {STREAM_CARDS.map((st) => {
                    const Icon = st.icon;
                    const active = selectedStream === st.id;
                    return (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => setSelectedStream(st.id)}
                        className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition cursor-pointer ${
                          active
                            ? "border-blue-600 bg-blue-50/70 ring-2 ring-blue-100"
                            : "border-slate-200 bg-white hover:border-blue-300"
                        }`}
                      >
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${st.iconBg}`}
                        >
                          <Icon size={19} aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#172554]">{st.label}</p>
                          <p className="truncate text-[11px] text-slate-500">{st.hindi}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                disabled={savingClass}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-700 disabled:opacity-60 cursor-pointer"
              >
                {savingClass ? "Saving..." : "Save & Open My Dashboard"}
                <ArrowRight size={16} aria-hidden="true" />
              </button>

              {hasValidSetup && (
                <button
                  type="button"
                  onClick={() => setEditingClass(false)}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      </main>
    );
  }

  const classNumber = user.studentClass === "12" ? "12" : "10";
  const basePath = `/class${classNumber}/bihar`;
  const activeStreamObj =
    classNumber === "12"
      ? class12Streams.find((s) => s.id === user.stream) || class12Streams[0]
      : null;

  const subjectCards =
    classNumber === "12"
      ? (activeStreamObj?.subjects || []).map((name) => ({
          name,
          slug: name.toLowerCase().replaceAll(" ", "-"),
          icon: BookOpen,
        }))
      : class10Subjects.map((item) => ({
          name: item.name,
          slug: item.name.toLowerCase().replaceAll(" ", "-"),
          icon: item.icon,
        }));

  const defaultSubjectSlug = subjectCards[0]?.slug || "mathematics";
  const countdown = getExamCountdownDays(classNumber);

  const totalAttempts = attempts.length;
  const avgPct = totalAttempts
    ? Math.round(
        attempts.reduce(
          (sum, item) =>
            sum + (item.totalQuestions ? (item.score / item.totalQuestions) * 100 : 0),
          0
        ) / totalAttempts
      )
    : 0;

  const coreModules = [
    {
      title: "Chapter Short Notes",
      desc: "Har chapter ke crisp exam points + Quick VVI Q&A revision.",
      to: `${basePath}/short-notes/${defaultSubjectSlug}`,
      icon: FileText,
      iconBg: "bg-emerald-50 text-emerald-700",
    },
    {
      title: "Chapter-wise Tests",
      desc: "Har chapter ka 30-question objective test + instant review.",
      to: `${basePath}/chapter-tests/${defaultSubjectSlug}`,
      icon: ClipboardCheck,
      iconBg: "bg-blue-50 text-blue-700",
    },
    {
      title: "Full Mock Tests",
      desc: "Bilingual exam-pattern full mock tests timer ke saath.",
      to: `${basePath}/mock-test`,
      icon: Award,
      iconBg: "bg-indigo-50 text-indigo-700",
    },
    {
      title: "Previous Year Papers",
      desc: "Bihar Board ke pichhle saalon ke real question papers.",
      to: `${basePath}/previous-papers`,
      icon: BookOpen,
      iconBg: "bg-amber-50 text-amber-700",
    },
    {
      title: `Class ${classNumber} Study Guide`,
      desc: "Exam pattern, scoring strategy, daily timetable & career.",
      to: `/guide/class${classNumber}`,
      icon: Compass,
      iconBg: "bg-blue-50 text-blue-700",
    },
    {
      title: "Bihar Board Info",
      desc: "Official BSEB admit card, model paper & result updates.",
      to: "/bihar-board-info",
      icon: Megaphone,
      iconBg: "bg-rose-50 text-rose-700",
    },
  ];

  return (
    <main className="min-h-screen bg-[#F8FAFC] pb-12 text-slate-800">
      {/* Compact Welcome Hero */}
      <section className="bg-gradient-to-br from-[#172554] via-blue-900 to-blue-700 px-5 py-8 text-white sm:px-8 sm:py-10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-blue-100">
                <GraduationCap size={14} aria-hidden="true" />
                Bihar Board · Class {classNumber}
                {activeStreamObj ? ` (${activeStreamObj.name})` : ""}
              </span>

              <button
                type="button"
                onClick={() => {
                  setSelectedClass(classNumber);
                  setSelectedStream(user.stream || "science");
                  setEditingClass(true);
                }}
                className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold text-white transition hover:bg-white/20 cursor-pointer"
              >
                <RefreshCw size={12} aria-hidden="true" />
                Change Class
              </button>
            </div>

            <h1 className="mt-3 text-2xl font-extrabold leading-tight sm:text-3xl">
              Namaste, {user.name}!
            </h1>
            <p className="mt-1.5 text-sm text-blue-100">
              Aapki Class {classNumber} ki saari study materials, tests aur notes
              ek hi jagah ready hain.
            </p>
          </div>

          {/* Exam Countdown Card */}
          <div className="flex items-center gap-3.5 rounded-2xl border border-white/15 bg-white/10 px-5 py-3.5 backdrop-blur-sm">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-400/20 text-amber-200">
              <CalendarClock size={22} aria-hidden="true" />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                Board Exam {countdown.year} Target
              </p>
              <p className="text-lg font-extrabold text-white">
                ~{countdown.days} Days Left
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-8 px-5 pt-7 sm:px-8">
        {/* 1. Core Study Modules Grid */}
        <section>
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#172554] sm:text-xl">
                Everything for Class {classNumber}
              </h2>
              <p className="text-xs text-slate-500">
                Ek click me apna preferred study section kholein.
              </p>
            </div>
            <Link
              to={`${basePath}/subjects`}
              className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline sm:text-sm"
            >
              All Subjects <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {coreModules.map((mod) => {
              const Icon = mod.icon;
              return (
                <Link
                  key={mod.title}
                  to={mod.to}
                  className="group flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-md"
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${mod.iconBg}`}
                  >
                    <Icon size={21} aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-[#172554] group-hover:text-blue-700">
                      {mod.title}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-slate-600">
                      {mod.desc}
                    </p>
                  </div>
                  <ArrowRight
                    size={16}
                    className="mt-1 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-blue-600"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </section>

        {/* 2. Your Subjects (Quick Access to Short Notes, Chapter Tests & PDFs) */}
        <section>
          <div className="mb-4">
            <h2 className="text-lg font-bold text-[#172554] sm:text-xl">
              Your Subjects
              {activeStreamObj ? ` · ${activeStreamObj.name}` : ""}
            </h2>
            <p className="text-xs text-slate-500">
              Har subject ke Chapter Short Notes, 30-Question Tests aur Hindi PDF
              notes seedha yahin se kholein.
            </p>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {subjectCards.map((subj) => {
              const Icon = subj.icon;
              const pdfPath = `/pdfs/notes/class${classNumber}/${subj.slug}.pdf`;
              return (
                <div
                  key={subj.slug}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <h3 className="font-bold text-[#172554]">{subj.name}</h3>
                  </div>

                  <div className="mt-3.5 flex flex-wrap gap-2">
                    <Link
                      to={`${basePath}/short-notes/${subj.slug}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100"
                    >
                      <FileText size={13} aria-hidden="true" />
                      Short Notes
                    </Link>

                    <Link
                      to={`${basePath}/chapter-tests/${subj.slug}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-800 transition hover:bg-blue-100"
                    >
                      <ClipboardCheck size={13} aria-hidden="true" />
                      30-Q Test
                    </Link>

                    <a
                      href={pdfPath}
                      download
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                    >
                      <Download size={13} aria-hidden="true" />
                      PDF
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. Recent Performance & Support Strip */}
        <section className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <TrendingUp size={18} className="text-blue-600" aria-hidden="true" />
                <h2 className="text-base font-bold text-[#172554]">
                  Recent Test Performance
                </h2>
              </div>
              <Link
                to="/profile"
                className="text-xs font-bold text-blue-600 hover:underline"
              >
                View Full History →
              </Link>
            </div>

            {totalAttempts === 0 ? (
              <div className="mt-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
                <p>Abhi aapne koi mock test submit nahi kiya hai.</p>
                <Link
                  to={`${basePath}/mock-test`}
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:underline"
                >
                  Pehla Mock Test Shuru Karo <ArrowRight size={13} />
                </Link>
              </div>
            ) : (
              <>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-blue-50 px-4 py-3">
                    <p className="text-xs text-slate-600">Tests Completed</p>
                    <p className="mt-0.5 text-2xl font-extrabold text-[#172554]">
                      {totalAttempts}
                    </p>
                  </div>
                  <div className="rounded-xl bg-emerald-50 px-4 py-3">
                    <p className="text-xs text-slate-600">Average Score</p>
                    <p className="mt-0.5 text-2xl font-extrabold text-emerald-700">
                      {avgPct}%
                    </p>
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  {attempts.slice(0, 3).map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 text-xs sm:text-sm"
                    >
                      <span className="truncate font-semibold text-slate-800">
                        {item.subjectName || "Mock Test"}
                      </span>
                      <div className="flex shrink-0 items-center gap-3">
                        <span className="font-bold text-blue-700">
                          {item.score}/{item.totalQuestions}
                        </span>
                        <span className="text-xs text-slate-400">
                          {formatShortDate(item.submittedAt)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-blue-100 bg-[#F4F8FF] p-5">
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                <MessageSquare size={19} aria-hidden="true" />
              </div>
              <h2 className="mt-3.5 text-base font-bold text-[#172554]">
                Need Help, Notes or Coaching Access?
              </h2>
              <p className="mt-1.5 text-xs leading-6 text-slate-600">
                Kisi chapter ka short note chahiye, question me doubt hai, ya aapke
                teacher/coaching ExamSaathi se judna chahte hain — humein seedha
                message bhejein.
              </p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
              >
                Contact Us <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-white px-4 py-2 text-xs font-semibold text-[#172554] transition hover:bg-blue-50"
              >
                About ExamSaathi
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
