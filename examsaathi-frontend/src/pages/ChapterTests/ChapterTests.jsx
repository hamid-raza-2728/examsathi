import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Clock3, FileQuestion, FileText } from "lucide-react";
import {
  getBankQuestions,
  getChapters,
  getSubjectInfo,
} from "../../data/chapters";

function ChapterTests({ classNumber }) {
  const { subject } = useParams();
  const info = getSubjectInfo(classNumber, subject);
  const chapters = getChapters(classNumber, subject);
  const bankSize = getBankQuestions(classNumber, subject).length;
  const subjectName = info?.subject || subject;
  const available = Math.min(30, bankSize);

  return (
    <div className="min-h-[70vh] bg-slate-50 px-4 py-10 sm:px-6">
      <div className="mx-auto w-full max-w-4xl">
        <Link
          to={`/class${classNumber}/bihar/subjects`}
          className="flex w-fit items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-800"
        >
          <ArrowLeft size={16} /> Saare subjects
        </Link>

        <h1 className="mt-4 text-3xl font-bold text-blue-950">
          {subjectName}
          {info?.subjectHi ? ` · ${info.subjectHi}` : ""}
        </h1>
        <p className="mt-2 text-slate-600">
          Chapter chuno aur usi chapter ka alag mock test do — har test mein{" "}
          {available} prashn honge.
        </p>

        {bankSize === 0 ? (
          <div className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-6 text-amber-800">
            <p className="font-semibold">Is subject ke prashn abhi bank mein nahi hain.</p>
            <p className="mt-1 text-sm">
              Tab tak neeche diye chapters ke important points PDF se taiyaari karo.
            </p>
            <a
              href={`/pdfs/notes/class${classNumber}/${subject}.pdf`}
              download
              className="mt-4 inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              महत्वपूर्ण बिंदु PDF (हिंदी)
            </a>
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            {chapters.map((chapter, i) => (
              <div
                key={chapter.index}
                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-blue-600 font-bold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h2 className="font-bold text-slate-800">{chapter.heading}</h2>
                    <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-500">
                      <span className="flex items-center gap-1">
                        <FileQuestion size={15} /> {available} prashn
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock3 size={15} /> 30 minute
                      </span>
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <Link
                    to={`/class${classNumber}/bihar/short-notes/${subject}?chapter=${chapter.index}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-100"
                  >
                    <FileText size={15} aria-hidden="true" />
                    Short Notes
                  </Link>
                  <Link
                    to={`/class${classNumber}/bihar/chapter-tests/${subject}/${chapter.index}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    Test शुरू करो <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ChapterTests;
