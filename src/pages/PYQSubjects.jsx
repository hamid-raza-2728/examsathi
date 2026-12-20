
import { BookOpen, ArrowRight, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";

function PYQSubjects({ classNumber }) {
  const { year } = useParams();

  const subjects = [
    "Mathematics",
    "Science",
    "Social Science",
    "English",
    "Hindi",
    "Urdu",
    "Sanskrit"
  ];

  // Bihar Board Class 10 Previous Year Question Papers
  const pdfLinks = {
    "2026": {
      Mathematics:
        "https://bsebresult.in/wp-content/uploads/2026/10/bihar-board-class-10-mathematics-110-seti-2026.pdf",

      Science:
        "https://bsebresult.in/wp-content/uploads/2026/10/bihar-board-class-10-science-112-set-e-2026.pdf",

      "Social Science":
        "https://bsebresult.in/wp-content/uploads/2026/10/bihar-board-class-10-social-science-111-set-e-2026.pdf",

      English:
        "https://bsebresult.in/wp-content/uploads/2026/10/bihar-board-class-10-english-113-set-j-2026.pdf",

      Hindi:
        "https://bsebresult.in/wp-content/uploads/2026/10/bihar-board-class-10-hindi-mt-101-set-d-2026.pdf",

      Sanskrit:
        "https://bsebresult.in/wp-content/uploads/2026/10/bihar-board-class-10-sanskrit-sil-105-set-d-2026.pdf",

      Urdu:
        "https://biharboardhub.online/api/public/pdf/3777c50f-d624-4cf2-ab30-f8d790db2447"
    },

    "2025": {
      Mathematics:
        "https://bsebresult.in/wp-content/uploads/2025/02/bihar-board-class-10-mathematics-110-set-b-2025.pdf",

      Science:
        "https://bsebresult.in/wp-content/uploads/2025/02/bihar-board-class-10-science-112-set-d-2025.pdf",

      "Social Science":
        "https://bsebresult.in/wp-content/uploads/2025/02/bihar-board-class-10-social-science-111-set-b-2025.pdf",

      English:
        "https://bsebresult.in/wp-content/uploads/2025/02/bihar-board-class-10-english-113-set-e-2025.pdf",

      Hindi:
        "https://bsebresult.in/wp-content/uploads/2025/02/bihar-board-class-10-hindi-mt-101-set-i-2025.pdf",

      Sanskrit:
        "https://bsebresult.in/wp-content/uploads/2025/02/bihar-board-class-10-sanskrit-sil-105-set-b-2025.pdf",

      Urdu:
        null
    },

    "2024": {
      Mathematics:
        "https://bsebresult.in/wp-content/uploads/2026/10/bihar-board-10th-math-question-paper-2024-new.pdf",

      Science:
        "https://bsebresult.in/wp-content/uploads/2026/10/bihar-board-10th-science-question-paper-2024-new.pdf",

      "Social Science":
        "https://bsebresult.in/wp-content/uploads/2026/10/bihar-board-10th-social-science-question-paper-2024-new.pdf",

      English:
        "https://bsebresult.in/wp-content/uploads/2026/10/bihar-board-10th-english-question-paper-2024-new.pdf",

      Hindi:
        "https://bsebresult.in/wp-content/uploads/2026/10/bihar-board-10th-hindi-mt-question-paper-2024-new.pdf",

      Urdu:
        "https://bsebresult.in/wp-content/uploads/2026/10/bihar-board-10th-urdu-question-paper-2024-new.pdf",

      Sanskrit:
        "https://bsebresult.in/wp-content/uploads/2026/10/bihar-board-10th-sanskrit-question-paper-2024-new.pdf"
    },

    "2023": {
      Mathematics:
        "https://drive.google.com/file/d/1q9uvDLi632ZJbiGct9TxCGxjTjCVS8Lp/view",

      Science:
        "https://drive.google.com/file/d/1J-iFceIUqMZd98WY8bdE-1mfAqB2EImt/view",

      "Social Science":
        "https://drive.google.com/file/d/10-75KSyJlmDiNIJ9nVKR-pqYsTYUuXYV/view",

      English:
        "https://drive.google.com/file/d/1CSmC2ZK9MiJea6oF_f1IuF5pdV6F7onn/view",

      Hindi:
        "https://drive.google.com/file/d/1YNYtCTcPXHX_sjvOTELcKJLNlTP_92Ln/view",

      Urdu:
        "https://drive.google.com/file/d/1wRcMnaNL83vGnEDnrp-2QKMMRzlKK2Ta/view",

      Sanskrit:
        "https://drive.google.com/file/d/1I_6WoEVDXaXpM6kdSMmChJ6My-OSQFUA/view"
    },

    "2022": {
      Mathematics:
        "https://bsebresult.in/wp-content/uploads/2024/12/bihar-board-class-10-mathematics-question-paper-2022.pdf",

      Science:
        "https://bsebresult.in/wp-content/uploads/2024/12/bihar-board-class-10-science-question-paper-2022.pdf",

      "Social Science":
        "https://bsebresult.in/wp-content/uploads/2024/12/bihar-board-10-social-science-question-paper-2022.pdf",

      English:
        "https://bsebresult.in/wp-content/uploads/2024/12/bihar-board-class-10th-english-question-paper-first-sitting-2022.pdf.pdf",

      Hindi:
        "https://bsebresult.in/wp-content/uploads/2024/12/bihar-board-class-10-hindi-mt-101-set-b-2022.pdf",

      Urdu:
        "https://drive.google.com/file/d/1q0dHXxBp3IYi7RLt4FLiw5LUbKMTVGsL/view",

      Sanskrit:
        "https://bsebresult.in/wp-content/uploads/2024/12/bihar-board-class-10-sanskrit-1st-shift-2022.pdf"
    },

    "2021": {
      Mathematics:
        "https://drive.google.com/file/d/1Z656NxiA_gsJvN4qH_Kbg5AGc0vnb2UR/view",

      Science:
        "https://drive.google.com/file/d/1JSMNisJccr5mzlbJqOj45Z8qs-J5jopo/view",

      "Social Science":
        "https://drive.google.com/file/d/19XTri9CIG1RPMYRWBdT2hp0rYp868G3S/view",

      English:
        "https://drive.google.com/file/d/1HvWeUNMb5oOh0x16mS779qeK8MaNr63d/view",

      Hindi:
        "https://drive.google.com/file/d/1ed6pGucXSM-84v9vt-1gnVt2iaDvp6p3/view",

      Urdu:
        "https://bsebresult.in/bihar-board-class-10-urdu-question-paper/",

      Sanskrit:
        "https://drive.google.com/file/d/1Yk6gT_RwJBC0u7pGH33_WogOPZGL2uBu/view"
    }
  };

  const openPaper = (subject) => {
    const url = pdfLinks[year]?.[subject];

    if (url) window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="bg-[#F8FAFC] min-h-screen px-6 md:px-12 py-16">
      <div className="max-w-7xl mx-auto">

        <p className="text-blue-600 font-semibold">
          Bihar Board · Class {classNumber} · {year}
        </p>

        <h1 className="text-3xl md:text-4xl font-bold text-[#172554] mt-3">
          Select Subject
        </h1>

        {classNumber === "12" ? (
          <div className="max-w-2xl rounded-2xl border border-blue-100 bg-white p-7 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <BookOpen size={24} aria-hidden="true" />
            </div>
            <h2 className="mt-5 text-xl font-bold text-[#172554]">Class 12 papers are being prepared</h2>
            <p className="mt-2 leading-relaxed text-slate-600">You can explore stream subjects, mock tests and study guidance while papers are added.</p>
            <Link to="/class12/bihar/subjects" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700">
              Explore subjects <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <>
            <p className="text-gray-500 mt-3 mb-10">
              Choose a subject to open its previous year question paper. Unavailable papers are marked clearly.
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {subjects.map((subject) => {
                const isAvailable = Boolean(pdfLinks[year]?.[subject]);

                return (
                  <button
                    key={subject}
                    type="button"
                    disabled={!isAvailable}
                    onClick={() => openPaper(subject)}
                    className={`group rounded-xl border p-6 text-left transition ${
                      isAvailable
                        ? "border-gray-200 bg-white hover:-translate-y-1 hover:border-blue-400 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                        : "cursor-not-allowed border-gray-100 bg-gray-50 opacity-70"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                        {isAvailable ? <BookOpen size={25} aria-hidden="true" /> : <FileText size={24} aria-hidden="true" />}
                      </div>
                      {isAvailable && <ArrowRight size={20} className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-blue-600" aria-hidden="true" />}
                    </div>
                    <h2 className="mt-5 text-xl font-bold text-[#172554]">{subject}</h2>
                    <p className={`mt-4 text-sm font-semibold ${isAvailable ? "text-blue-600" : "text-slate-500"}`}>
                      {isAvailable ? "Open question paper →" : "Not available yet"}
                    </p>
                  </button>
                );
              })}
            </div>
          </>
        )}

      </div>
    </section>
  );
}

export default PYQSubjects;
