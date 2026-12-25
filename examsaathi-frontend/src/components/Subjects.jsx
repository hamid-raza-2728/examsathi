
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, BookOpen, ChevronLeft, ClipboardCheck, Download, FileText } from "lucide-react";
import class10Subjects from "../data/class10/subjects";
import class12Streams from "../data/class12/streams";

function Subjects({ className }) {
  const navigate = useNavigate();
  const isClass12 = className?.includes("12");

  const [selectedStream, setSelectedStream] = useState(null);

  const openPractice = (subject) => {
    const subjectSlug = subject.toLowerCase().replaceAll(" ", "-");
    const path = isClass12
      ? `/class12/bihar/mock-test/start/${selected.id}/${subjectSlug}`
      : `/class10/bihar/mock-test/${encodeURIComponent(subject)}`;

    navigate(path);
  };

  const selected = class12Streams.find(
    (stream) => stream.id === selectedStream
  );

  const subjectsToShow = isClass12
    ? selected?.subjects || []
    : class10Subjects;

  return (
    <section className="bg-[#F8FAFC] px-6 md:px-12 py-12">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-[#172554]">
            {isClass12 ? "Explore Class 12 Streams" : "Explore Class 10 Subjects"}
          </h2>

          <p className="text-gray-500 mt-3">
            {isClass12
              ? "Choose your stream to explore its subjects."
              : "Choose a subject and start learning."}
          </p>
        </div>

        {isClass12 && (
          <>
            <div className="grid sm:grid-cols-3 gap-4">
              {class12Streams.map((stream) => {
                const Icon = stream.icon;

                return (
                  <button
                    key={stream.id}
                    type="button"
                    onClick={() => setSelectedStream(stream.id)}
                    aria-pressed={selectedStream === stream.id}
                    className={`text-left bg-white border rounded-xl p-5 transition hover:shadow-md ${
                      selectedStream === stream.id
                        ? "border-blue-500 ring-2 ring-blue-100"
                        : "border-gray-200 hover:border-blue-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="bg-blue-50 w-11 h-11 rounded-lg flex items-center justify-center">
                        <Icon size={23} className="text-blue-600" />
                      </div>

                      <ArrowRight size={18} className="text-blue-600" />
                    </div>

                    <h3 className="font-bold text-[#172554] mt-4">
                      {stream.name}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      {stream.hindi}
                    </p>

                    <p className="text-sm text-gray-500 mt-3">
                      {stream.description}
                    </p>
                  </button>
                );
              })}
            </div>

            {selected && (
              <div className="mt-7">
                <button
                  onClick={() => setSelectedStream(null)}
                  className="flex items-center gap-1 text-blue-600 text-sm font-semibold mb-4"
                >
                  <ChevronLeft size={17} />
                  Change Stream
                </button>

                <h3 className="text-xl font-bold text-[#172554] mb-4">
                  {selected.name} Subjects
                </h3>
              </div>
            )}
          </>
        )}

        {(!isClass12 || selected) && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {subjectsToShow.map((subject) => {
              const name = typeof subject === "string" ? subject : subject.name;
              const Icon =
                typeof subject === "string"
                  ? BookOpen
                  : subject.icon;
              const subjectSlug = name.toLowerCase().replaceAll(" ", "-");
              const practiceAvailable =
                !isClass12 || selected.practiceSubjects.includes(subjectSlug);
              const notesPath = `/pdfs/notes/class${isClass12 ? "12" : "10"}/${subjectSlug}.pdf`;

              return (
                <div
                  key={name}
                  className="bg-white border border-gray-200 rounded-xl p-5 hover:border-blue-400 hover:shadow-md transition"
                >
                  <div className="bg-blue-50 w-12 h-12 rounded-lg flex items-center justify-center">
                    <Icon size={25} className="text-blue-600" />
                  </div>

                  <h3 className="text-lg font-bold text-[#172554] mt-4">
                    {name}
                  </h3>

                  <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
                    <Link
                      to={
                        isClass12
                          ? `/class12/bihar/short-notes/${subjectSlug}`
                          : `/class10/bihar/short-notes/${subjectSlug}`
                      }
                      className="inline-flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm font-semibold text-emerald-800 transition hover:border-emerald-300 hover:bg-emerald-100"
                    >
                      <span className="inline-flex items-center gap-2">
                        <FileText size={16} aria-hidden="true" />
                        Chapter-wise Short Notes
                      </span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>

                    <Link
                      to={
                        isClass12
                          ? `/class12/bihar/chapter-tests/${subjectSlug}`
                          : `/class10/bihar/chapter-tests/${subjectSlug}`
                      }
                      className="inline-flex items-center justify-between rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2.5 text-sm font-semibold text-blue-800 transition hover:border-blue-300 hover:bg-blue-100"
                    >
                      <span className="inline-flex items-center gap-2">
                        <ClipboardCheck size={16} aria-hidden="true" />
                        Chapter-wise Test (30 प्रश्न)
                      </span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <button
                        type="button"
                        disabled={!practiceAvailable}
                        onClick={() => openPractice(name)}
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                          practiceAvailable
                            ? "text-blue-600 hover:text-blue-800 cursor-pointer"
                            : "cursor-not-allowed text-slate-400"
                        }`}
                      >
                        {practiceAvailable ? "Full Mock Test" : "Mock test coming soon"}
                        {practiceAvailable && <ArrowRight size={14} aria-hidden="true" />}
                      </button>

                      <a
                        href={notesPath}
                        download
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#172554]"
                      >
                        <Download size={14} aria-hidden="true" />
                        Subject PDF (हिंदी)
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </section>
  );
}

export default Subjects;
