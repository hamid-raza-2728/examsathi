import { useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Download,
  Eye,
  EyeOff,
  FileText,
  HelpCircle,
  Lightbulb,
  Printer,
  Search,
  Sparkles,
} from "lucide-react";
import {
  getBankQuestions,
  getChapterNoteDetail,
  getChapters,
  getSubjectInfo,
} from "../../data/chapters";

function loadRevisedSet(storageKey) {
  try {
    const raw = localStorage.getItem(storageKey);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function ChapterNotes({ classNumber }) {
  const { subject } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const info = getSubjectInfo(classNumber, subject);
  const chapters = useMemo(
    () => getChapters(classNumber, subject),
    [classNumber, subject]
  );
  const bankSize = useMemo(
    () => getBankQuestions(classNumber, subject).length,
    [classNumber, subject]
  );

  const rawChapterParam = Number(searchParams.get("chapter"));
  const activeIndex =
    Number.isInteger(rawChapterParam) &&
    rawChapterParam >= 0 &&
    rawChapterParam < chapters.length
      ? rawChapterParam
      : 0;

  const storageKey = `examsaathi_revised_notes_${classNumber}_${subject}`;
  const [revisedChapters, setRevisedChapters] = useState(() =>
    loadRevisedSet(storageKey)
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [showAnswers, setShowAnswers] = useState(true);
  const [qaLang, setQaLang] = useState("both");

  const detail = useMemo(
    () => getChapterNoteDetail(classNumber, subject, activeIndex, 8),
    [classNumber, subject, activeIndex]
  );

  const subjectName = info?.subject || subject;
  const pdfPath = `/pdfs/notes/class${classNumber}/${subject}.pdf`;

  const selectChapter = (idx) => {
    setSearchParams({ chapter: String(idx) });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleRevised = (idx) => {
    setRevisedChapters((prev) => {
      const next = prev.includes(idx)
        ? prev.filter((item) => item !== idx)
        : [...prev, idx];
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // ignore storage quota issues
      }
      return next;
    });
  };

  if (!info || !chapters.length || !detail) {
    return (
      <main className="min-h-[70vh] bg-[#F8FAFC] px-4 py-14 text-slate-800">
        <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <BookOpen
            size={36}
            className="mx-auto text-blue-600"
            aria-hidden="true"
          />
          <h1 className="mt-4 text-2xl font-bold text-[#172554]">
            Chapter Short Notes Abhi Uplabdh Nahi Hain
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Is subject ke chapter-wise short notes jald hi add kiye jayenge.
          </p>
          <Link
            to={`/class${classNumber}/bihar/subjects`}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Saare Subjects Dekho
          </Link>
        </div>
      </main>
    );
  }

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredChapters = chapters.filter((ch) => {
    if (!normalizedQuery) return true;
    const inHeading = ch.heading.toLowerCase().includes(normalizedQuery);
    const inPoints = ch.points.some((pt) =>
      pt.toLowerCase().includes(normalizedQuery)
    );
    return inHeading || inPoints;
  });

  const isCurrentRevised = revisedChapters.includes(activeIndex);
  const progressPct = Math.round(
    (revisedChapters.length / chapters.length) * 100
  );
  const hasPrev = activeIndex > 0;
  const hasNext = activeIndex < chapters.length - 1;

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-slate-800">
      {/* Top Subject Header */}
      <section className="bg-gradient-to-br from-[#172554] via-blue-900 to-blue-700 px-5 py-10 text-white sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              to={`/class${classNumber}/bihar/subjects`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-100 transition hover:text-white"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              Class {classNumber} Subjects
            </Link>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-blue-100">
              <Sparkles size={13} aria-hidden="true" />
              Bihar Board · Chapter-wise Short Notes
            </span>
          </div>

          <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl">
                {subjectName}
                {info.subjectHi ? ` · ${info.subjectHi}` : ""}
              </h1>
              <p className="mt-3 text-sm leading-7 text-blue-100 sm:text-base">
                {info.intro}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={pdfPath}
                download
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-[#172554] transition hover:bg-blue-50"
              >
                <Download size={16} aria-hidden="true" />
                Full Subject PDF (हिंदी)
              </a>

              {bankSize > 0 && (
                <Link
                  to={`/class${classNumber}/bihar/chapter-tests/${subject}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  <ClipboardCheck size={16} aria-hidden="true" />
                  Chapter Tests (30 प्रश्न)
                </Link>
              )}
            </div>
          </div>

          {/* Revision Progress Strip */}
          <div className="mt-6 rounded-xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-blue-100">
              <span>
                Revision Progress: {revisedChapters.length} / {chapters.length}{" "}
                Chapters Revised
              </span>
              <span>{progressPct}% Complete</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-emerald-400 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[290px_1fr]">
          {/* Left Sidebar: Chapter Navigator */}
          <aside className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:sticky lg:top-6">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold uppercase tracking-wide text-[#172554]">
                  Chapters ({chapters.length})
                </h2>
                <span className="text-xs font-medium text-slate-500">
                  Select to read
                </span>
              </div>

              <div className="relative mt-3">
                <Search
                  size={15}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search chapter or topic..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs outline-none transition focus:border-blue-500 focus:bg-white"
                />
              </div>

              <nav
                className="mt-3 space-y-1.5"
                aria-label="Chapter short notes list"
              >
                {filteredChapters.map((chapter) => {
                  const isActive = chapter.index === activeIndex;
                  const isDone = revisedChapters.includes(chapter.index);

                  return (
                    <button
                      key={chapter.index}
                      type="button"
                      onClick={() => selectChapter(chapter.index)}
                      className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition cursor-pointer ${
                        isActive
                          ? "border-blue-600 bg-blue-50 text-[#172554] shadow-xs"
                          : "border-transparent bg-slate-50/70 text-slate-700 hover:border-slate-200 hover:bg-slate-100/70"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                          isDone
                            ? "bg-emerald-600 text-white"
                            : isActive
                              ? "bg-blue-600 text-white"
                              : "bg-white text-slate-600 border border-slate-200"
                        }`}
                      >
                        {isDone ? "✓" : chapter.index + 1}
                      </span>

                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold leading-snug">
                          {chapter.heading}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-500">
                          {chapter.pointsCount} key points
                          {isDone ? " · Revised" : ""}
                        </p>
                      </div>
                    </button>
                  );
                })}

                {filteredChapters.length === 0 && (
                  <p className="py-4 text-center text-xs text-slate-500">
                    Koi matching chapter nahi mila.
                  </p>
                )}
              </nav>
            </div>
          </aside>

          {/* Right Panel: Active Chapter Notes */}
          <div className="space-y-6">
            {/* Chapter Title & Actions Card */}
            <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 bg-slate-50/80 px-5 py-5 sm:px-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-800">
                      Chapter {activeIndex + 1} of {chapters.length}
                    </span>
                    <h2 className="mt-2.5 text-2xl font-extrabold text-[#172554]">
                      {detail.chapter.heading}
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Exam-focused key points, formulas &amp; high-scoring
                      revision summary
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => toggleRevised(activeIndex)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                        isCurrentRevised
                          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                          : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700"
                      }`}
                    >
                      <CheckCircle2 size={15} aria-hidden="true" />
                      {isCurrentRevised ? "Marked Revised" : "Mark as Revised"}
                    </button>

                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700 cursor-pointer"
                    >
                      <Printer size={15} aria-hidden="true" />
                      Print Notes
                    </button>
                  </div>
                </div>
              </div>

              {/* Core Revision Points */}
              <div className="p-5 sm:p-7">
                <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#172554]">
                  <FileText
                    size={17}
                    className="text-blue-600"
                    aria-hidden="true"
                  />
                  महत्वपूर्ण शॉर्ट नोट्स (Key Exam Points)
                </div>

                <ol className="mt-4 space-y-3.5">
                  {detail.chapter.points.map((point, index) => (
                    <li
                      key={point}
                      className="flex items-start gap-3.5 rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-4 transition hover:border-blue-200"
                    >
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-xs font-bold text-white">
                        {index + 1}
                      </span>
                      <p className="text-sm leading-7 text-slate-800 sm:text-[15px]">
                        {point}
                      </p>
                    </li>
                  ))}
                </ol>

                {/* Exam Tip Callout */}
                <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/80 p-4 text-sm text-amber-950">
                  <Lightbulb
                    size={19}
                    className="mt-0.5 shrink-0 text-amber-600"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-bold">Board Exam Revision Tip</p>
                    <p className="mt-0.5 text-xs leading-6 text-amber-900">
                      In points ko 2 baar dhyan se padhne ke baad neeche diye
                      Quick VVI Questions solve karo aur phir is chapter ka
                      30-question timed test dekar apni taiyari pakki karo.
                    </p>
                  </div>
                </div>

                {/* Direct CTA to Chapter Test */}
                {bankSize > 0 && (
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-gradient-to-r from-[#172554] to-blue-700 p-5 text-white">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                        Test Your Revision
                      </p>
                      <h3 className="mt-1 text-base font-bold">
                        Is Chapter ka 30-Question Mock Test Do
                      </h3>
                      <p className="mt-0.5 text-xs text-blue-100">
                        Abhi jo short notes padhe unhe turant practice me check
                        karo.
                      </p>
                    </div>
                    <Link
                      to={`/class${classNumber}/bihar/chapter-tests/${subject}/${activeIndex}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-[#172554] transition hover:bg-blue-50"
                    >
                      Start Chapter Test
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </div>
            </article>

            {/* Quick VVI Q&A Revision Snapshot */}
            {detail.quickQuestions.length > 0 && (
              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <HelpCircle
                        size={18}
                        className="text-blue-600"
                        aria-hidden="true"
                      />
                      <h3 className="text-lg font-bold text-[#172554]">
                        Quick VVI Q&amp;A Snapshot (Self-Revision)
                      </h3>
                    </div>
                    <p className="mt-1 text-xs text-slate-500">
                      Is chapter se jude important exam questions aur unke seedhe
                      answers.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs font-semibold">
                      {[
                        { id: "both", label: "EN + HI" },
                        { id: "hi", label: "हिंदी" },
                        { id: "en", label: "English" },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setQaLang(opt.id)}
                          className={`rounded-md px-2.5 py-1 transition cursor-pointer ${
                            qaLang === opt.id
                              ? "bg-white text-[#172554] shadow-xs"
                              : "text-slate-600 hover:text-[#172554]"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowAnswers((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700 cursor-pointer"
                    >
                      {showAnswers ? (
                        <>
                          <EyeOff size={14} aria-hidden="true" />
                          Hide Answers
                        </>
                      ) : (
                        <>
                          <Eye size={14} aria-hidden="true" />
                          Show Answers
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  {detail.quickQuestions.map((q, idx) => {
                    const ansEn = q.optionsEn?.[q.correctAnswer] || "";
                    const ansHi = q.optionsHi?.[q.correctAnswer] || "";

                    return (
                      <div
                        key={q.id ?? idx}
                        className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4"
                      >
                        <div className="flex items-start gap-3">
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-100 text-xs font-bold text-blue-800">
                            Q{idx + 1}
                          </span>
                          <div className="min-w-0 flex-1">
                            {(qaLang === "both" || qaLang === "en") &&
                              q.questionEn && (
                                <p className="text-sm font-semibold text-slate-900">
                                  {q.questionEn}
                                </p>
                              )}
                            {(qaLang === "both" || qaLang === "hi") &&
                              q.questionHi &&
                              (qaLang === "hi" ||
                                q.questionHi !== q.questionEn) && (
                                <p className="mt-0.5 text-sm font-medium text-slate-700">
                                  {q.questionHi}
                                </p>
                              )}

                            {showAnswers ? (
                              <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs sm:text-sm">
                                <p className="font-bold text-emerald-800">
                                  Answer:{" "}
                                  {qaLang === "hi"
                                    ? ansHi || ansEn
                                    : qaLang === "en"
                                      ? ansEn || ansHi
                                      : ansEn && ansHi && ansEn !== ansHi
                                        ? `${ansEn} (${ansHi})`
                                        : ansEn || ansHi}
                                </p>
                                {(q.explanationEn || q.explanationHi) && (
                                  <p className="mt-1 text-xs leading-5 text-emerald-900/90">
                                    {qaLang === "hi"
                                      ? q.explanationHi || q.explanationEn
                                      : q.explanationEn || q.explanationHi}
                                  </p>
                                )}
                              </div>
                            ) : (
                              <p className="mt-2 text-xs italic text-slate-400">
                                Answer hidden (Self-check mode — click &ldquo;Show
                                Answers&rdquo; above to reveal)
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Previous / Next Chapter Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              {hasPrev ? (
                <button
                  type="button"
                  onClick={() => selectChapter(activeIndex - 1)}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-xs transition hover:border-blue-300 hover:text-blue-700 cursor-pointer"
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                  Previous Chapter
                </button>
              ) : (
                <span />
              )}

              {hasNext && (
                <button
                  type="button"
                  onClick={() => selectChapter(activeIndex + 1)}
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-blue-700 cursor-pointer"
                >
                  Next Chapter
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
