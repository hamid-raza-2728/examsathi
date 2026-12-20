import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import class10QuickAccess from "../data/class10/quickAccess";
import class12QuickAccess from "../data/class12/quickAccess";

function QuickAccess({ className }) {
  const classNumber = className.includes("12") ? "12" : "10";
  const resources = classNumber === "12" ? class12QuickAccess : class10QuickAccess;

  return (
    <section className="bg-white px-5 py-14 sm:px-8 md:py-16 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-600">Class {classNumber} · Bihar Board</p>
            <h2 className="mt-2 text-2xl font-bold text-[#172554] sm:text-3xl">Pick up where you need help</h2>
          </div>
          <p className="max-w-lg text-sm leading-relaxed text-slate-500">
            The most-used study tools are one tap away.
          </p>
        </div>

        <div className={`grid gap-4 sm:grid-cols-2 ${classNumber === "10" ? "xl:grid-cols-4" : "xl:grid-cols-3"}`}>
          {resources.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                to={item.path}
                className="group rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition hover:-translate-y-1 hover:border-blue-200 hover:bg-white hover:shadow-lg hover:shadow-blue-100/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700 transition group-hover:bg-blue-600 group-hover:text-white">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <ArrowUpRight size={19} className="text-slate-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-600" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-bold text-[#172554]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default QuickAccess;
