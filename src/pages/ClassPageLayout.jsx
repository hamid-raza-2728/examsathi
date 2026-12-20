
import QuickAccess from "../components/QuickAccess";
import { BookOpen, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

function ClassPageLayout({ className }) {
  const navigate = useNavigate();

  const classNumber = className.includes("12") ? "12" : "10";
  const basePath = `/class${classNumber}/bihar`;

  return (
    <>
      <section className="bg-[#F8FAFC] px-6 md:px-12 py-16 md:py-24">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          <div>
            <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
              Bihar Board · {className}
            </span>

            <h1 className="text-4xl md:text-5xl font-bold text-[#172554] leading-tight mt-6">
              Your {className} Board Exam Preparation Starts Here.
            </h1>

            <p className="text-gray-600 text-lg mt-5 leading-relaxed">
              Access complete syllabus, chapter-wise study materials,
              previous year papers and mock tests — all in one place.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <button
                onClick={() => navigate(`${basePath}/subjects`)}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
              >
                Explore Subjects
                <ArrowRight size={18} />
              </button>

              <button
                onClick={() => navigate(`${basePath}/syllabus`)}
                className="flex items-center gap-2 bg-white border border-blue-200 text-blue-700 hover:bg-blue-50 px-6 py-3 rounded-lg font-semibold transition"
              >
                <BookOpen size={18} />
                View Syllabus
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <img
              src="/images/student-exam.jpg"
              alt={`${className} student preparing for board exams`}
              className="w-full max-w-lg h-auto object-contain rounded-xl"
            />
          </div>

        </div>
      </section>

      <QuickAccess className={className} />
    </>
  );
}

export default ClassPageLayout;
