
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, FileText } from "lucide-react";

function PreviousPapers({ classNumber = "10" }) {
  const years = [2026,2025, 2024, 2023, 2022, 2021];

  return (
    <section className="bg-[#F8FAFC] min-h-screen px-6 md:px-12 py-16">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="mb-12">
          <p className="text-blue-600 font-semibold">
            Bihar Board · Class {classNumber}
          </p>

          <h1 className="text-3xl md:text-4xl font-bold text-[#172554] mt-3">
            Previous Year Papers
          </h1>

          <p className="text-gray-500 mt-3">
            {classNumber === "12"
              ? "Class 12 papers are not available yet. Explore your subjects and mock tests in the meantime."
              : "Select an examination year to explore subject-wise question papers."}
          </p>
        </div>

        {classNumber === "12" ? (
          <div className="rounded-2xl border border-blue-100 bg-white p-7 shadow-sm sm:p-9">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <BookOpen size={24} aria-hidden="true" />
            </div>
            <h2 className="mt-5 text-xl font-bold text-[#172554]">Class 12 papers are being prepared</h2>
            <p className="mt-2 max-w-2xl leading-relaxed text-slate-600">
              In the meantime, explore your stream subjects, study guides and mock tests.
            </p>
            <Link
              to="/class12/bihar/subjects"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              Explore Class 12 subjects <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {years.map((year) => (

            <Link
              key={year}
              to={`/class${classNumber}/bihar/previous-papers/${year}`}
              className="group rounded-xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >

              <div className="flex items-center justify-between">

                <div className="bg-blue-50 w-12 h-12 rounded-lg flex items-center justify-center">
                  <FileText size={25} className="text-blue-600" />
                </div>

                <ArrowRight
                  size={20}
                  className="text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition"
                />

              </div>

              <h2 className="text-2xl font-bold text-[#172554] mt-6">
                {year}
              </h2>

              <p className="text-gray-500 text-sm mt-2">
                Previous Year Question Papers
              </p>

              <p className="text-blue-600 font-semibold text-sm mt-5">
                Explore Papers →
              </p>

            </Link>

          ))}

        </div>
        )}

      </div>
    </section>
  );
}

export default PreviousPapers;
