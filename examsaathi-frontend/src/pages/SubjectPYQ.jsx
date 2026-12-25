
import { useNavigate, useParams } from "react-router-dom";
import { FileText, ArrowRight } from "lucide-react";

function SubjectPYQ() {
  const navigate = useNavigate();
  const { classNumber, subject } = useParams();

  const years = [2026,2025, 2024, 2023, 2022, 2021];

  const subjectName = subject
    .split("-")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return (
    <section className="bg-[#F8FAFC] min-h-screen px-6 md:px-12 py-16">
      <div className="max-w-7xl mx-auto">

        <p className="text-blue-600 font-semibold">
          Bihar Board · Class {classNumber}
        </p>

        <h1 className="text-3xl md:text-4xl font-bold text-[#172554] mt-3">
          {subjectName} Previous Year Papers
        </h1>

        <p className="text-gray-500 mt-3 mb-10">
          Select a year to view the question paper.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {years.map((year) => (
            <div
              key={year}
              className="bg-white border border-gray-200 rounded-xl p-6 hover:border-blue-400 hover:shadow-lg transition"
            >
              <div className="flex justify-between items-center">
                <div className="bg-blue-50 w-12 h-12 rounded-lg flex items-center justify-center">
                  <FileText size={25} className="text-blue-600" />
                </div>

                <ArrowRight size={20} className="text-gray-400" />
              </div>

              <h2 className="text-2xl font-bold text-[#172554] mt-6">
                {year}
              </h2>

              <p className="text-gray-500 text-sm mt-2">
                {subjectName} Question Paper
              </p>

              <p className="text-blue-600 text-sm font-semibold mt-5">
                PDF Coming Soon
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default SubjectPYQ;
