import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Clock3, FileText, Play } from "lucide-react";

function Class10MockTestConfirmation() {
  const { subject } = useParams();
  const navigate = useNavigate();
  const subjectName = subject
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");

  const startTest = () => {
    navigate(`/class10/bihar/mock-test/${subject}`);
  };

  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-slate-50 px-5 py-12">
      <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-blue-100/50 sm:p-9">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
          <FileText size={30} aria-hidden="true" />
        </div>
        <div className="mt-5 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-600">Class 10 · Bihar Board</p>
          <h1 className="mt-2 text-3xl font-bold text-[#172554]">Ready to start?</h1>
          <p className="mt-3 text-slate-600">Review your test details before you begin.</p>
        </div>

        <div className="mt-7 rounded-2xl border border-blue-100 bg-blue-50/70 p-5 text-center">
          <p className="text-sm font-medium text-blue-700">Selected subject</p>
          <h2 className="mt-1 text-2xl font-bold text-[#172554]">{subjectName}</h2>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-600">
            <Clock3 size={17} className="text-blue-600" aria-hidden="true" />
            120 minutes
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={startTest}
            className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            <Play size={17} aria-hidden="true" /> Start test
          </button>
          <button
            type="button"
            onClick={() => navigate("/class10/bihar/mock-test")}
            className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            <ArrowLeft size={17} aria-hidden="true" /> Choose another
          </button>
        </div>
      </div>
    </section>
  );
}

export default Class10MockTestConfirmation;
