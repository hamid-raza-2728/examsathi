import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Sparkles,
} from "lucide-react";

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#f4f8ff] px-5 py-14 sm:px-8 md:py-20 lg:px-12">
      <div className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-blue-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -left-20 -z-10 h-80 w-80 rounded-full bg-indigo-200/30 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 lg:gap-16">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm">
            <Sparkles size={16} aria-hidden="true" />
            A simpler way to prepare for board exams
          </div>

          <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[#172554] sm:text-5xl lg:text-6xl">
            Board exam prep,
            <span className="mt-2 block text-blue-600">made clearer.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Find subject resources and study guidance for Class 10 and Class 12,
            with mock tests for both and Class 10 previous papers in one place.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/class10"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              Explore Class 10 <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link
              to="/class12"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white px-6 py-3 font-semibold text-[#172554] transition hover:border-blue-400 hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              Explore Class 12
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 size={17} className="text-emerald-600" aria-hidden="true" />
              Bihar Board resources
            </span>
            <span className="inline-flex items-center gap-2">
              <BookOpen size={17} className="text-blue-600" aria-hidden="true" />
              Study at your own pace
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="rounded-[2rem] border border-white bg-white p-3 shadow-2xl shadow-blue-200/60 sm:p-4">
            <img
              src="/images/hero-examsaathi.jpg"
              alt="Two students preparing for exams together with books and a laptop"
              className="h-[280px] w-full rounded-[1.5rem] object-cover sm:h-[390px]"
              width="1672"
              height="941"
              fetchPriority="high"
            />
            <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/70 bg-white/95 p-4 shadow-lg backdrop-blur sm:bottom-8 sm:left-8 sm:right-8 sm:p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                  <GraduationCap size={26} aria-hidden="true" />
                </div>
                <div>
                  <p className="font-bold text-[#172554]">Learn. Practice. Improve.</p>
                  <p className="mt-0.5 text-sm text-slate-500">Your next study step starts here.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -right-2 -top-4 flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-sm font-semibold text-[#172554] shadow-lg sm:-right-4 sm:top-5 sm:px-4 sm:py-3">
            <CheckCircle2 size={19} className="text-emerald-600" aria-hidden="true" />
            Class 10 &amp; 12
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
