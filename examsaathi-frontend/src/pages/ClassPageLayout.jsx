
import QuickAccess from "../components/QuickAccess";
import {
  BookOpen,
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  FileText,
  ClipboardCheck,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function ClassPageLayout({ className }) {
  const navigate = useNavigate();

  const classNumber = className.includes("12") ? "12" : "10";
  const basePath = `/class${classNumber}/bihar`;

  return (
    <>
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 px-4 py-10 sm:px-8 sm:py-14 md:py-16 lg:px-12">

        {/* Background Decorations */}
        <div className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-blue-300/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 -z-10 h-96 w-96 rounded-full bg-indigo-300/30 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">

          {/* Left Content */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3.5 py-1.5 text-xs font-bold text-blue-700 shadow-sm backdrop-blur sm:px-4 sm:py-2 sm:text-sm">
              <Sparkles size={15} />
              Bihar Board · {className}
            </span>

            <h1 className="mt-4 text-3xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:mt-6 sm:text-5xl lg:text-6xl">
              Your Class {classNumber}
              <span className="mt-1.5 block bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent sm:mt-2">
                Board Preparation
              </span>
              Starts Here.
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:mt-6 sm:text-lg sm:leading-8">
              Everything you need to prepare confidently for your Bihar
              Board exams. Explore subject resources, chapter-wise study
              materials, previous year papers and mock tests — all in one place.
            </p>

            {/* CTA Buttons */}
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:gap-4">
              <button
                onClick={() => navigate(`${basePath}/subjects`)}
                className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition duration-300 hover:-translate-y-0.5 hover:bg-blue-700 sm:min-h-14 sm:px-7 sm:text-base cursor-pointer"
              >
                Explore Subjects
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>

              <button
                onClick={() => navigate(`${basePath}/mock-test`)}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl border border-blue-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-800 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-blue-400 hover:bg-blue-50 sm:min-h-14 sm:px-7 sm:text-base cursor-pointer"
              >
                <BookOpen size={18} className="text-blue-600" />
                Start Mock Test
              </button>
            </div>

            {/* Highlights */}
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2.5 text-xs font-medium text-slate-600 sm:mt-8 sm:text-sm">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 size={18} className="text-emerald-600" />
                Complete Study Resources
              </span>

              <span className="inline-flex items-center gap-2">
                <CheckCircle2 size={18} className="text-emerald-600" />
                Exam-focused Preparation
              </span>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative mx-auto w-full max-w-xl">

            <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-blue-300/40 to-indigo-300/40 blur-2xl" />

            <div className="relative rounded-3xl border border-white/80 bg-white/70 p-2.5 shadow-xl shadow-blue-900/10 backdrop-blur sm:rounded-[2rem] sm:p-4">

              <img
                src="/images/student-exam.jpg"
                alt={`${className} student preparing for board exams`}
                className="h-[240px] w-full rounded-2xl object-cover sm:h-[360px] sm:rounded-[1.5rem] md:h-[400px]"
                width="800"
                height="600"
                fetchPriority="high"
              />

              {/* Image Caption */}
              <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/70 bg-white/95 p-3 shadow-lg backdrop-blur sm:bottom-8 sm:left-8 sm:right-8 sm:rounded-2xl sm:p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700 sm:h-11 sm:w-11">
                    <GraduationCap size={22} />
                  </div>

                  <div>
                    <p className="text-sm font-bold text-slate-900 sm:text-base">
                      Learn. Practice. Succeed.
                    </p>
                    <p className="text-xs text-slate-500 sm:text-sm">
                      Take one step closer to your goal.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Resource Card */}
            <div className="absolute -right-5 top-6 hidden items-center gap-3 rounded-2xl border border-white bg-white px-4 py-3 shadow-xl sm:flex">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                <FileText size={21} />
              </div>

              <div>
                <p className="text-sm font-bold text-slate-900">
                  Study Materials
                </p>
                <p className="text-xs text-slate-500">
                  Chapter-wise Resources
                </p>
              </div>
            </div>

            {/* Floating Mock Test Card */}
            <div className="absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-2xl border border-white bg-white px-4 py-3 shadow-xl sm:flex">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                <ClipboardCheck size={21} />
              </div>

              <div>
                <p className="text-sm font-bold text-slate-900">
                  Practice Tests
                </p>
                <p className="text-xs text-slate-500">
                  Test Your Preparation
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <QuickAccess className={className} />
    </>
  );
}

export default ClassPageLayout;
