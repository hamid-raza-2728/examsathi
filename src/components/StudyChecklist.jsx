import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpenCheck, CalendarDays, Check, ClipboardCheck, RotateCcw } from "lucide-react";

const tasksFor = (classNumber) => [
  {
    id: "revise",
    title: "Revise one subject",
    description: "Open a subject and review its quick notes.",
    href: `/class${classNumber}/bihar/subjects`,
    action: "Explore subjects",
    Icon: BookOpenCheck,
  },
  {
    id: "practice",
    title: "Practise with a mock test",
    description: "Try a timed practice set and check your answers.",
    href: `/class${classNumber}/bihar/mock-test`,
    action: "Choose a mock test",
    Icon: ClipboardCheck,
  },
  {
    id: "resources",
    title: classNumber === "10" ? "Solve a previous paper" : "Review your study guide",
    description: classNumber === "10"
      ? "Build exam confidence with a Bihar Board paper."
      : "Use your guide to plan focused revision.",
    href: classNumber === "10" ? "/class10/bihar/previous-papers" : "/guide/class12",
    action: classNumber === "10" ? "View previous papers" : "Open study guide",
    Icon: CalendarDays,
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
        // Keep the checklist usable when browser storage is unavailable.
      }
      return next;
    });
  };

  const resetChecklist = () => {
    setChecked({});
    try {
      localStorage.removeItem(storageKey);
    } catch {
      // Reset the visible checklist even if browser storage is unavailable.
    }
  };

  return (
    <section className="bg-slate-50 px-5 py-14 sm:px-8 md:py-16 lg:px-12" aria-labelledby="daily-plan-title">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1.5 text-sm font-semibold text-blue-800">
              <CalendarDays size={16} aria-hidden="true" /> A little progress every day
            </span>
            <h2 id="daily-plan-title" className="mt-4 text-3xl font-bold tracking-tight text-[#172554] sm:text-4xl">
              Today&apos;s study plan
            </h2>
            <p className="mt-3 max-w-xl leading-relaxed text-slate-600">
              Pick a class and work through a few useful steps. Your checklist stays saved in this browser for today.
            </p>

            <div className="mt-6 inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm" aria-label="Choose class">
              {["10", "12"].map((number) => (
                <button
                  key={number}
                  type="button"
                  onClick={() => setClassNumber(number)}
                  aria-pressed={classNumber === number}
                  className={`rounded-lg px-5 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${classNumber === number ? "bg-blue-700 text-white shadow-sm" : "text-slate-600 hover:bg-slate-100"}`}
                >
                  Class {number}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <p className="text-sm font-semibold text-slate-500">CLASS {classNumber} · DAILY CHECKLIST</p>
                <p className="mt-1 text-lg font-bold text-[#172554]">{completedCount} of {tasks.length} steps complete</p>
              </div>
              <div className="h-2.5 w-32 overflow-hidden rounded-full bg-slate-100" role="progressbar" aria-label="Daily plan progress" aria-valuemin={0} aria-valuemax={tasks.length} aria-valuenow={completedCount}>
                <div className="h-full rounded-full bg-blue-600 transition-all" style={{ width: `${(completedCount / tasks.length) * 100}%` }} />
              </div>
            </div>

            <ol className="mt-2 divide-y divide-slate-100">
              {tasks.map(({ id, title, description, href, action, Icon }) => (
                <li key={id} className="flex gap-3 py-4 sm:gap-4">
                  <button
                    type="button"
                    onClick={() => toggleTask(id)}
                    aria-label={`${checked[id] ? "Mark incomplete" : "Mark complete"}: ${title}`}
                    aria-pressed={Boolean(checked[id])}
                    className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${checked[id] ? "border-emerald-600 bg-emerald-600 text-white" : "border-slate-300 bg-white text-transparent hover:border-blue-500"}`}
                  >
                    <Check size={15} aria-hidden="true" />
                  </button>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start gap-2">
                      <Icon size={18} className="mt-0.5 shrink-0 text-blue-600" aria-hidden="true" />
                      <div>
                        <h3 className={`font-semibold ${checked[id] ? "text-slate-400 line-through" : "text-slate-800"}`}>{title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-500">{description}</p>
                      </div>
                    </div>
                    <Link to={href} className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:text-blue-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
                      {action} <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </li>
              ))}
            </ol>

            {completedCount > 0 && (
              <button type="button" onClick={resetChecklist} className="mt-2 inline-flex items-center gap-2 rounded-lg px-2 py-1 text-sm font-semibold text-slate-500 hover:bg-slate-50 hover:text-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
                <RotateCcw size={15} aria-hidden="true" /> Reset today&apos;s checklist
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default StudyChecklist;
