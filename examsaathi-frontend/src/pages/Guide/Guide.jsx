import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  Compass,
  FileCheck2,
  GraduationCap,
} from "lucide-react";

const classGuides = [
  {
    id: "class10",
    badge: "BSEB Matric",
    title: "Class 10 Guide",
    subtitle: "Board Exam Strategy + After 10th Stream Guide",
    description:
      "50% OMR + 50% Subjective pattern ko samjho, har subject ki smart taiyari karo aur 10th ke baad sahi stream chuno.",
    path: "/guide/class10",
    icon: BookOpen,
    accentBg: "bg-blue-50 text-blue-700 border-blue-100",
    badgeClass: "bg-blue-50 text-blue-700",
    buttonClass: "bg-blue-600 text-white hover:bg-blue-700",
    cta: "Open Class 10 Guide",
    highlights: [
      "Bihar Board 500-marks exam pattern aur marking breakdown",
      "Subject-wise high-scoring tips (Maths, Science, SST, Languages)",
      "Regular day aur Exam-month revision timetable",
      "10th ke baad Science, Commerce, Arts aur Polytechnic guide",
    ],
  },
  {
    id: "class12",
    badge: "BSEB Intermediate",
    title: "Class 12 Guide",
    subtitle: "Stream Roadmap + Board & Career Planning",
    description:
      "Science, Commerce ya Arts — apni stream ke hisaab se board exam strategy, entrance exams aur career options explore karo.",
    path: "/guide/class12",
    icon: GraduationCap,
    accentBg: "bg-indigo-50 text-indigo-700 border-indigo-100",
    badgeClass: "bg-indigo-50 text-indigo-700",
    buttonClass: "bg-[#172554] text-white hover:bg-blue-900",
    cta: "Open Class 12 Guide",
    highlights: [
      "Theory + Practical aur 50% Objective pattern clarity",
      "Science, Commerce aur Arts ke stream-wise scoring tips",
      "Board + Entrance balance karne ka practical study routine",
      "12th ke baad degrees, entrance exams aur Bihar scholarships",
    ],
  },
];

const guideBenefits = [
  {
    icon: FileCheck2,
    title: "Exam Pattern Clarity",
    desc: "OMR double-choice rule, passing marks aur First Division target ek nazar me.",
  },
  {
    icon: CalendarClock,
    title: "Practical Study Plans",
    desc: "Normal din aur exam ke last 30 din ke liye realistic, followable timetable.",
  },
  {
    icon: Compass,
    title: "Clear Career Direction",
    desc: "Class 10 ke baad sahi stream aur Class 12 ke baad best college/career options.",
  },
];

function Guide() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-slate-800">
      {/* Header */}
      <section className="bg-gradient-to-br from-[#172554] via-blue-900 to-blue-700 px-4 py-10 text-white sm:px-8 sm:py-12 md:py-14">
        <div className="mx-auto max-w-5xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-blue-100">
            <Compass size={14} aria-hidden="true" />
            Bihar Board · Student Guide
          </span>

          <h1 className="mx-auto mt-5 max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl">
            Sahi Guidance, Smart Taiyari.
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
            Apni class select karo aur Bihar Board exam pattern, subject-wise
            scoring strategy, daily revision plan aur career roadmap ek hi jagah
            pao.
          </p>
        </div>
      </section>

      {/* Class Selection */}
      <section className="mx-auto max-w-5xl px-4 py-8 sm:px-8 sm:py-12">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
            Step 1 · Select Your Class
          </p>
          <h2 className="mt-2 text-2xl font-bold text-[#172554] sm:text-3xl">
            Apni Class Chunein
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {classGuides.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.id}
                to={item.path}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-400 hover:shadow-lg sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl border ${item.accentBg}`}
                    >
                      <Icon size={24} aria-hidden="true" />
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${item.badgeClass}`}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-bold text-[#172554]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-blue-700">
                    {item.subtitle}
                  </p>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                    {item.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircle2
                          size={16}
                          className="mt-0.5 shrink-0 text-emerald-600"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7">
                  <span
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition ${item.buttonClass}`}
                  >
                    {item.cta}
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* What's Inside Strip */}
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {guideBenefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 text-base font-bold text-[#172554]">
                  {benefit.title}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-600">
                  {benefit.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}

export default Guide;
