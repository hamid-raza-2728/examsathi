import { Link } from "react-router-dom";
import WhyExamSaathi from "./WhyExamSaathi";
import {
  ArrowUpRight,
  GraduationCap,
} from "lucide-react";
import class10HomePath from "../data/class10/homePath";
import class12HomePath from "../data/class12/homePath";

const classPaths = [class10HomePath, class12HomePath];

function StudyPaths() {
  return (
    <>
      <section id="study-paths" className="scroll-mt-8 bg-white px-4 py-10 sm:px-8 sm:py-14 md:py-16 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-7 max-w-2xl text-center sm:mb-10">
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-700 sm:px-4 sm:py-2 sm:text-sm">
              <GraduationCap size={16} aria-hidden="true" />
              Choose your class
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#172554] sm:mt-4 sm:text-4xl">
              Your preparation, <span className="text-blue-600">your next step.</span>
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:mt-3 sm:text-base">
              Jump straight to the resource you need. These study materials and tools
              are currently available for Bihar Board.
            </p>
          </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {classPaths.map((studyPath) => {
            const ClassIcon = studyPath.icon;

            return (
              <article
                key={studyPath.number}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100/60"
              >
                <div className="bg-gradient-to-br from-[#172554] via-blue-800 to-blue-600 p-6 text-white sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold tracking-[0.18em] text-blue-200">{studyPath.level} · BIHAR BOARD</p>
                      <h3 className="mt-3 text-2xl font-bold sm:text-3xl">{studyPath.title}</h3>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-blue-100 sm:text-base">
                        {studyPath.description}
                      </p>
                    </div>
                    <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 sm:flex">
                      <ClassIcon size={29} aria-hidden="true" />
                    </div>
                  </div>
                </div>

                <div className={`grid ${studyPath.number === "12" ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
                  {studyPath.links.map((item) => {
                    const Icon = item.icon;

                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        className={`group flex min-h-[76px] items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 transition hover:bg-blue-50/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-blue-600 ${studyPath.number === "10" ? "sm:odd:border-r" : ""}`}
                      >
                        <span className="flex items-center gap-3">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-100">
                            <Icon size={19} aria-hidden="true" />
                          </span>
                          <span className="text-sm font-semibold text-slate-700">{item.label}</span>
                        </span>
                        <ArrowUpRight size={17} className="shrink-0 text-slate-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-600" aria-hidden="true" />
                      </Link>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-6 text-center text-sm text-slate-500">
          Looking for another board? More board resources are on the way.
        </p>
        </div>
      </section>
      <WhyExamSaathi />
    </>
  );
}

export default StudyPaths;
