
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import class10QuickAccess from "../data/class10/quickAccess";
import class12QuickAccess from "../data/class12/quickAccess";

function QuickAccess({ className }) {
  const classNumber = className.includes("12") ? "12" : "10";
  const resources =
    classNumber === "12" ? class12QuickAccess : class10QuickAccess;

  const colors = [
    "bg-blue-100 text-blue-700 group-hover:bg-blue-600",
    "bg-violet-100 text-violet-700 group-hover:bg-violet-600",
    "bg-emerald-100 text-emerald-700 group-hover:bg-emerald-600",
    "bg-amber-100 text-amber-700 group-hover:bg-amber-500",
    "bg-rose-100 text-rose-700 group-hover:bg-rose-600",
    "bg-cyan-100 text-cyan-700 group-hover:bg-cyan-600",
    "bg-indigo-100 text-indigo-700 group-hover:bg-indigo-600",
    "bg-orange-100 text-orange-700 group-hover:bg-orange-600",
  ];

  return (
    <section className="relative overflow-hidden bg-white px-4 py-10 sm:px-8 sm:py-14 md:py-16 lg:px-12">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-32 top-10 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-7 flex flex-col gap-4 sm:mb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700">
              <Sparkles size={16} />
              Your learning toolkit
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Everything You Need
              <span className="block text-blue-600">
                to Prepare Better.
              </span>
            </h2>

            <p className="mt-3 max-w-xl leading-relaxed text-slate-600">
              Explore useful study resources, practise questions and
              prepare confidently for your Bihar Board examinations.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 px-5 py-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-700 shadow-sm">
              <GraduationCap size={24} />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                Selected Class
              </p>
              <p className="font-bold text-slate-900">
                Class {classNumber} · Bihar Board
              </p>
            </div>
          </div>
        </div>

        {/* Resource Cards */}
        <div
          className={`grid gap-5 sm:grid-cols-2 ${
            classNumber === "10" ? "xl:grid-cols-4" : "xl:grid-cols-3"
          }`}
        >
          {resources.map((item, index) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                to={item.path}
                className="group relative flex min-h-[225px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                {/* Top accent */}
                <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-blue-500 to-indigo-500 transition-transform duration-300 group-hover:scale-x-100" />

                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-110 group-hover:text-white ${
                      colors[index % colors.length]
                    }`}
                  >
                    <Icon size={23} aria-hidden="true" />
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-50 text-slate-400 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">
                    <ArrowUpRight size={19} aria-hidden="true" />
                  </span>
                </div>

                <div className="mt-6 flex-1">
                  <h3 className="text-lg font-bold text-slate-900 transition-colors group-hover:text-blue-700">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 text-sm font-bold text-blue-700">
                  Explore resource
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-9 flex flex-col gap-4 rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-700 p-6 text-white shadow-lg shadow-blue-200/50 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15">
              <BookOpen size={25} />
            </div>

            <div>
              <h3 className="text-lg font-bold">
                Your preparation starts here.
              </h3>
              <p className="mt-1 text-sm text-blue-100">
                Choose a resource and take your next step towards success.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-50 cursor-pointer"
          >
            Back to top
            <ArrowUpRight size={17} />
          </button>
        </div>
      </div>
    </section>
  );
}

export default QuickAccess;
