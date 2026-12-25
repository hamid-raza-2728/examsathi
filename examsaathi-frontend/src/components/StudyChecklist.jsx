
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  BookOpenCheck,
  CalendarDays,
  Check,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  Target,
  Trophy,
} from "lucide-react";

const tasksFor = (classNumber) => [
  {
    id: "revise",
    title: "Revise one subject",
    description: "Open a subject and review its quick notes.",
    href: `/class${classNumber}/bihar/subjects`,
    action: "Explore subjects",
    Icon: BookOpenCheck,
    color: "blue",
  },
  {
    id: "practice",
    title: "Practise with a mock test",
    description: "Try a timed practice set and check your answers.",
    href: `/class${classNumber}/bihar/mock-test`,
    action: "Choose a mock test",
    Icon: ClipboardCheck,
    color: "indigo",
  },
  {
    id: "resources",
    title:
      classNumber === "10"
        ? "Solve a previous paper"
        : "Review your study guide",
    description:
      classNumber === "10"
        ? "Build exam confidence with a Bihar Board paper."
        : "Use your guide to plan focused revision.",
    href:
      classNumber === "10"
        ? "/class10/bihar/previous-papers"
        : "/guide/class12",
    action:
      classNumber === "10" ? "View previous papers" : "Open study guide",
    Icon: CalendarDays,
    color: "emerald",
  },
];

const todayKey = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
};

function StudyChecklist() {
  const [classNumber, setClassNumber] = useState("10");
  const [checked, setChecked] = useState({});

  const dateKey = todayKey();
  const storageKey = `examsaathi-study-checklist-${dateKey}-${classNumber}`;
  const tasks = tasksFor(classNumber);
  const completedCount = tasks.filter((task) => checked[task.id]).length;
  const progress = Math.round((completedCount / tasks.length) * 100);

  useEffect(() => {
    try {
      setChecked(JSON.parse(localStorage.getItem(storageKey) || "{}"));
    } catch {
      setChecked({});
    }
  }, [storageKey]);

  const toggleTask = (taskId) => {
    setChecked((current) => {
      const next = { ...current, [taskId]: !current[taskId] };

      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // Keep the checklist usable.
      }

      return next;
    });
  };

  const resetChecklist = () => {
    setChecked({});

    try {
      localStorage.removeItem(storageKey);
    } catch {
      // Reset visible checklist.
    }
  };

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/60 to-indigo-50 px-4 py-10 sm:px-8 sm:py-14 md:py-16 lg:px-12"
      aria-labelledby="daily-plan-title"
    >
      <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-7 text-center sm:mb-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-3.5 py-1.5 text-xs font-semibold text-blue-700 shadow-sm sm:px-4 sm:py-2 sm:text-sm">
            <CalendarDays size={15} />
            Your daily learning routine
          </span>

          <h2
            id="daily-plan-title"
            className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:mt-4 sm:text-4xl"
          >
            Make Every Study Day Count
          </h2>

          <p className="mx-auto mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:mt-3 sm:text-base">
            Small steps every day lead to better preparation.
            Choose your class, complete your tasks and track your progress.
          </p>
        </div>

        <div className="grid gap-5 sm:gap-7 lg:grid-cols-[0.85fr_1.5fr] lg:items-stretch">

          {/* Progress Panel */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-blue-700 via-blue-700 to-indigo-800 p-5 text-white shadow-xl shadow-blue-900/15 sm:rounded-3xl sm:p-8">

            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border-[35px] border-white/5" />

            <div className="relative">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-blue-50 sm:text-sm">
                  <Target size={15} />
                  Daily goal
                </span>

                <Trophy size={24} className="text-amber-300" />
              </div>

              <h3 className="mt-5 text-xl font-bold sm:mt-7 sm:text-3xl">
                Your Study Progress
              </h3>

              <p className="mt-2 max-w-sm text-sm leading-relaxed text-blue-100 sm:mt-3">
                Stay consistent with your preparation. Complete these small
                tasks and make today productive.
              </p>

              {/* Class Selector */}
              <div className="mt-5 sm:mt-7">
                <p className="mb-2.5 text-xs font-semibold text-blue-100 sm:text-sm">
                  SELECT YOUR CLASS
                </p>

                <div className="flex gap-2.5 sm:gap-3">
                  {["10", "12"].map((number) => (
                    <button
                      key={number}
                      type="button"
                      onClick={() => setClassNumber(number)}
                      aria-pressed={classNumber === number}
                      className={`rounded-xl px-5 py-2.5 text-sm font-bold transition cursor-pointer sm:px-6 sm:py-3 ${
                        classNumber === number
                          ? "bg-white text-blue-800 shadow-lg"
                          : "border border-white/30 bg-white/10 text-white hover:bg-white/20"
                      }`}
                    >
                      Class {number}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Progress Circle */}
            <div className="relative mt-6 flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm sm:mt-8 sm:gap-5 sm:p-5">
              <div
                className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-[6px] border-white/25 text-2xl font-extrabold"
                style={{
                  background: `conic-gradient(#86efac ${progress}%, transparent ${progress}%)`,
                }}
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-800">
                  {progress}%
                </span>
              </div>

              <div>
                <p className="text-lg font-bold">
                  {completedCount === tasks.length
                    ? "Daily goal completed!"
                    : "Keep moving forward"}
                </p>
                <p className="mt-1 text-sm text-blue-100">
                  {completedCount} of {tasks.length} tasks completed today
                </p>
              </div>
            </div>

            <div className="relative mt-6">
              <div className="flex justify-between text-xs font-semibold text-blue-100">
                <span>Daily completion</span>
                <span>{progress}%</span>
              </div>

              <div
                className="mt-2 h-2.5 overflow-hidden rounded-full bg-white/20"
                role="progressbar"
                aria-label="Daily plan progress"
                aria-valuemin={0}
                aria-valuemax={tasks.length}
                aria-valuenow={completedCount}
              >
                <div
                  className="h-full rounded-full bg-emerald-300 transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Tasks Panel */}
          <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-lg shadow-slate-200/50 sm:p-7">

            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                  Class {classNumber} checklist
                </p>
                <h3 className="mt-1 text-xl font-bold text-slate-900">
                  Today's Tasks
                </h3>
              </div>

              {completedCount > 0 && (
                <button
                  type="button"
                  onClick={resetChecklist}
                  className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
                >
                  <RotateCcw size={15} />
                  Reset
                </button>
              )}
            </div>

            <div className="mt-5 space-y-4">
              {tasks.map(({ id, title, description, href, action, Icon }) => (
                <div
                  key={id}
                  className={`flex gap-4 rounded-2xl border p-4 transition duration-200 sm:p-5 ${
                    checked[id]
                      ? "border-emerald-200 bg-emerald-50/50"
                      : "border-slate-200 bg-slate-50/60 hover:border-blue-200 hover:bg-blue-50/40"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleTask(id)}
                    aria-label={`${checked[id] ? "Mark incomplete" : "Mark complete"}: ${title}`}
                    aria-pressed={Boolean(checked[id])}
                    className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                      checked[id]
                        ? "border-emerald-600 bg-emerald-600 text-white"
                        : "border-slate-300 bg-white text-transparent hover:border-blue-500"
                    }`}
                  >
                    <Check size={16} />
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                        <Icon size={20} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h4
                          className={`font-bold ${
                            checked[id]
                              ? "text-slate-400 line-through"
                              : "text-slate-800"
                          }`}
                        >
                          {title}
                        </h4>

                        <p className="mt-1 text-sm leading-relaxed text-slate-500">
                          {description}
                        </p>

                        <Link
                          to={href}
                          className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-blue-700 transition hover:text-blue-900"
                        >
                          {action}
                          <ArrowUpRight size={16} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-center gap-2 rounded-xl bg-blue-50 px-4 py-3 text-sm text-blue-800">
              <CheckCircle2 size={17} className="shrink-0" />
              Your daily progress is saved automatically in this browser.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default StudyChecklist;
