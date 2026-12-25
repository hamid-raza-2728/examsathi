import { useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  CircleSlash,
  FileText,
  Grid2X2,
  Home,
  Lightbulb,
  RotateCcw,
  Search,
  Target,
  TrendingUp,
  XCircle,
} from "lucide-react";

const STATUS_META = {
  correct: {
    label: "Correct",
    labelHi: "सही",
    badgeClass: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    borderAccent: "border-l-emerald-500",
    chipClass: "bg-emerald-600 text-white",
    icon: CheckCircle2,
  },
  wrong: {
    label: "Wrong",
    labelHi: "गलत",
    badgeClass: "bg-rose-50 text-rose-700 border border-rose-200",
    borderAccent: "border-l-rose-500",
    chipClass: "bg-rose-500 text-white",
    icon: XCircle,
  },
  skipped: {
    label: "Skipped",
    labelHi: "छोड़ा गया",
    badgeClass: "bg-slate-100 text-slate-700 border border-slate-200",
    borderAccent: "border-l-slate-400",
    chipClass: "bg-slate-400 text-white",
    icon: CircleSlash,
  },
};

function getPerformanceBand(pct) {
  if (pct >= 80) {
    return {
      title: "Shandaar! Topper Level Performance",
      subtitle: "Aapki pakad is topic par bahut strong hai. Isi consistency ko banaye rakho!",
      badgeClass: "bg-emerald-400/20 text-emerald-100 border-emerald-300/40",
      strokeColor: "#34d399",
    };
  }
  if (pct >= 60) {
    return {
      title: "First Division Level! Bahut Badhiya",
      subtitle: "Achha score hai — galat hue sawalon ko revise karke aasani se 80%+ jaa sakte ho.",
      badgeClass: "bg-blue-400/20 text-blue-100 border-blue-300/40",
      strokeColor: "#60a5fa",
    };
  }
  if (pct >= 40) {
    return {
      title: "Good Effort! Thoda Aur Revision Karo",
      subtitle: "Neeche apne galat questions aur explanations dhyan se dekho, agle test me score jump karega.",
      badgeClass: "bg-amber-400/20 text-amber-100 border-amber-300/40",
      strokeColor: "#fbbf24",
    };
  }
  return {
    title: "Keep Practicing! Short Notes Revise Karo",
    subtitle: "Har topper yahin se shuru karta hai — chapter ke short notes padhkar dobara attempt karo.",
    badgeClass: "bg-rose-400/20 text-rose-100 border-rose-300/40",
    strokeColor: "#fb7185",
  };
}

function MockTestResult({ classNumber }) {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [activeFilter, setActiveFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [lang, setLang] = useState("both");
  const [showMap, setShowMap] = useState(false);
  const [highlight, setHighlight] = useState(null);

  const review = useMemo(() => {
    if (!state) return null;
    if (!state.result && Array.isArray(state.questions)) {
      return state.questions.map((question, index) => {
        const selected = state.answers?.[index];
        const attempted = selected !== undefined;
        const correct = attempted && selected === question.correctAnswer;
        return {
          id: question.id ?? index,
          number: index + 1,
          questionEn: question.questionEn,
          questionHi: question.questionHi,
          selectedOptionEn: attempted ? question.optionsEn[selected] : null,
          selectedOptionHi: attempted ? question.optionsHi[selected] : null,
          correctOptionEn: question.optionsEn[question.correctAnswer],
          correctOptionHi: question.optionsHi[question.correctAnswer],
          correct,
          explanationEn: question.explanationEn,
          explanationHi: question.explanationHi,
          attempted,
          status: !attempted ? "skipped" : correct ? "correct" : "wrong",
        };
      });
    }
    if (!state.result) return null;
    return state.result.review.map((item, index) => {
      const attempted = item.selectedOptionOrder !== null;
      return {
        id: item.questionId,
        number: index + 1,
        questionEn: item.questionEn,
        questionHi: item.questionHi,
        selectedOptionEn: item.selectedOptionEn,
        selectedOptionHi: item.selectedOptionHi,
        correctOptionEn: item.correctOptionEn,
        correctOptionHi: item.correctOptionHi,
        correct: item.correct,
        explanationEn: item.explanationEn,
        explanationHi: item.explanationHi,
        attempted,
        status: !attempted ? "skipped" : item.correct ? "correct" : "wrong",
      };
    });
  }, [state]);

  if (!state || !review) {
    return (
      <main className="flex min-h-[65vh] flex-col items-center justify-center bg-[#F8FAFC] px-4 py-14 text-center">
        <div className="max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <Award size={36} className="mx-auto text-blue-600" aria-hidden="true" />
          <h1 className="mt-4 text-xl font-bold text-[#172554]">
            No Test Result Found
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Result dekhne ke liye pehle koi mock test ya chapter test submit karo.
          </p>
          <button
            type="button"
            onClick={() => navigate(`/class${classNumber || "10"}/bihar/mock-test`)}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 cursor-pointer"
          >
            Go to Mock Tests
          </button>
        </div>
      </main>
    );
  }

  const { subject } = state;
  const totalQuestions = state.result ? state.result.totalQuestions : review.length;
  const correctCount = state.result
    ? state.result.score
    : review.filter((item) => item.correct).length;
  const attemptedCount = review.filter((item) => item.attempted).length;
  const wrongCount = attemptedCount - correctCount;
  const skippedCount = totalQuestions - attemptedCount;

  const pctNum = totalQuestions ? (correctCount / totalQuestions) * 100 : 0;
  const percentage = pctNum.toFixed(1);
  const accuracy = attemptedCount
    ? ((correctCount / attemptedCount) * 100).toFixed(1)
    : "0.0";

  const band = getPerformanceBand(pctNum);

  const correctBarPct = totalQuestions ? (correctCount / totalQuestions) * 100 : 0;
  const wrongBarPct = totalQuestions ? (wrongCount / totalQuestions) * 100 : 0;
  const skippedBarPct = totalQuestions ? (skippedCount / totalQuestions) * 100 : 0;

  // Circular SVG score ring math
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference - (Math.min(100, Math.max(0, pctNum)) / 100) * circumference;

  const counts = {
    all: totalQuestions,
    wrong: wrongCount,
    correct: correctCount,
    skipped: skippedCount,
  };

  const normalizedQuery = query.trim().toLowerCase();
  const filteredQuestions = review.filter((item) => {
    const matchesStatus = activeFilter === "all" || item.status === activeFilter;
    const matchesSearch =
      !normalizedQuery ||
      item.questionEn?.toLowerCase().includes(normalizedQuery) ||
      item.questionHi?.toLowerCase().includes(normalizedQuery) ||
      String(item.number) === normalizedQuery;
    return matchesStatus && matchesSearch;
  });

  const jumpToQuestion = (item) => {
    setActiveFilter("all");
    setQuery("");
    setHighlight(item.number);
    window.setTimeout(() => {
      document
        .getElementById(`result-question-${item.number}`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 60);
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] pb-14 text-slate-800">
      {/* Top Score Hero */}
      <section className="bg-gradient-to-br from-[#172554] via-blue-900 to-blue-700 px-5 py-10 text-white sm:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold ${band.badgeClass}`}
              >
                <Award size={14} aria-hidden="true" />
                {band.title}
              </span>

              <h1 className="mt-4 text-2xl font-extrabold leading-tight sm:text-4xl">
                {subject}
              </h1>
              <p className="mt-1 text-sm font-medium text-blue-200">
                Bihar Board · Class {classNumber} Test Result Analysis
              </p>
              <p className="mt-3 text-sm leading-6 text-blue-100">
                {band.subtitle}
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => navigate(`/class${classNumber}/bihar/mock-test`)}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-[#172554] transition hover:bg-blue-50 cursor-pointer"
                >
                  <RotateCcw size={15} aria-hidden="true" />
                  Take Another Test
                </button>
                <Link
                  to={`/class${classNumber}/bihar/subjects`}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  <FileText size={15} aria-hidden="true" />
                  Revise Short Notes
                </Link>
                <Link
                  to="/profile"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-sm font-semibold text-blue-100 transition hover:bg-white/10 hover:text-white"
                >
                  My Saved Results
                </Link>
              </div>
            </div>

            {/* Score Gauge */}
            <div className="flex items-center gap-5 self-stretch rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm md:self-auto">
              <div className="relative h-28 w-28 shrink-0">
                <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r={radius}
                    fill="none"
                    stroke="rgba(255,255,255,0.18)"
                    strokeWidth="9"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r={radius}
                    fill="none"
                    stroke={band.strokeColor}
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeOffset}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xl font-extrabold text-white">
                    {percentage}%
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-200">
                    Score
                  </span>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                  Marks Obtained
                </p>
                <p className="mt-1 text-3xl font-extrabold text-white">
                  {correctCount}
                  <span className="text-lg font-semibold text-blue-200">
                    {" "}
                    / {totalQuestions}
                  </span>
                </p>
                <p className="mt-1.5 text-xs text-blue-100">
                  Attempted: {attemptedCount} / {totalQuestions}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics & Breakdown Strip */}
      <section className="mx-auto -mt-5 max-w-5xl px-5 sm:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="flex items-center gap-3 rounded-xl border border-emerald-100 bg-emerald-50/70 p-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                <CheckCircle2 size={20} aria-hidden="true" />
              </div>
              <div>
                <p className="text-xl font-extrabold text-emerald-700">
                  {correctCount}
                </p>
                <p className="text-xs font-medium text-slate-600">Correct · सही</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-rose-100 bg-rose-50/70 p-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-rose-100 text-rose-700">
                <XCircle size={20} aria-hidden="true" />
              </div>
              <div>
                <p className="text-xl font-extrabold text-rose-600">
                  {wrongCount}
                </p>
                <p className="text-xs font-medium text-slate-600">Wrong · गलत</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-200/80 text-slate-600">
                <CircleSlash size={20} aria-hidden="true" />
              </div>
              <div>
                <p className="text-xl font-extrabold text-slate-700">
                  {skippedCount}
                </p>
                <p className="text-xs font-medium text-slate-600">Skipped · छोड़े</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                <Target size={20} aria-hidden="true" />
              </div>
              <div>
                <p className="text-xl font-extrabold text-blue-700">
                  {accuracy}%
                </p>
                <p className="text-xs font-medium text-slate-600">Accuracy · सटीकता</p>
              </div>
            </div>
          </div>

          {/* Stacked visual bar */}
          <div className="mt-4">
            <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              {correctBarPct > 0 && (
                <div
                  className="bg-emerald-500 transition-all"
                  style={{ width: `${correctBarPct}%` }}
                  title={`Correct: ${correctCount}`}
                />
              )}
              {wrongBarPct > 0 && (
                <div
                  className="bg-rose-500 transition-all"
                  style={{ width: `${wrongBarPct}%` }}
                  title={`Wrong: ${wrongCount}`}
                />
              )}
              {skippedBarPct > 0 && (
                <div
                  className="bg-slate-300 transition-all"
                  style={{ width: `${skippedBarPct}%` }}
                  title={`Skipped: ${skippedCount}`}
                />
              )}
            </div>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <TrendingUp size={13} className="text-blue-600" aria-hidden="true" />
                Tip: Pehle <strong className="text-rose-600">Wrong ({wrongCount})</strong> tab par click karke apni galtiyan sudharo.
              </span>
              <span>
                {correctCount} Correct · {wrongCount} Wrong · {skippedCount} Skipped
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Review Controls Bar */}
      <section className="mx-auto mt-6 max-w-5xl px-5 sm:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#172554]">
                Question-by-Question Review
              </h2>
              <p className="text-xs text-slate-500">
                Filter, search ya question number se seedha kisi bhi sawal par jao.
              </p>
            </div>

            {/* Language Switcher */}
            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-0.5 text-xs font-semibold">
              {[
                { id: "both", label: "EN + HI" },
                { id: "hi", label: "हिंदी" },
                { id: "en", label: "English" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLang(opt.id)}
                  className={`rounded-lg px-3 py-1.5 transition cursor-pointer ${
                    lang === opt.id
                      ? "bg-white text-[#172554] shadow-xs"
                      : "text-slate-600 hover:text-[#172554]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Filter Tabs */}
          <div
            className="mt-4 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter questions by result status"
          >
            {[
              { key: "all", label: "All Questions", count: counts.all },
              { key: "wrong", label: "Wrong / Mistakes", count: counts.wrong },
              { key: "correct", label: "Correct", count: counts.correct },
              { key: "skipped", label: "Skipped", count: counts.skipped },
            ].map((tab) => {
              const isSelected = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.key)}
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer sm:text-sm ${
                    isSelected
                      ? tab.key === "wrong"
                        ? "bg-rose-600 text-white shadow-xs"
                        : tab.key === "correct"
                          ? "bg-emerald-600 text-white shadow-xs"
                          : "bg-blue-600 text-white shadow-xs"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      isSelected ? "bg-white/20 text-white" : "bg-white text-slate-600"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search + Collapsible Question Map Toggle */}
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search question text or number (e.g. 12, photosynthesis, संधि)..."
                aria-label="Search questions"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowMap((prev) => !prev)}
              aria-expanded={showMap}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700 cursor-pointer"
            >
              <Grid2X2 size={16} aria-hidden="true" />
              Question Map
              {showMap ? (
                <ChevronUp size={16} aria-hidden="true" />
              ) : (
                <ChevronDown size={16} aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Collapsible Question Map */}
          {showMap && (
            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/80 p-4">
              <div className="flex flex-wrap gap-1.5">
                {review.map((item) => {
                  const meta = STATUS_META[item.status];
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => jumpToQuestion(item)}
                      title={`${meta.label} — Question ${item.number}`}
                      aria-label={`Go to question ${item.number}, ${meta.label}`}
                      className={`h-8 w-8 rounded-lg text-xs font-bold transition cursor-pointer ${
                        highlight === item.number
                          ? "bg-[#172554] text-white ring-2 ring-blue-300"
                          : meta.chipClass
                      } hover:opacity-85`}
                    >
                      {item.number}
                    </button>
                  );
                })}
              </div>
              <div className="mt-3 flex flex-wrap gap-4 text-[11px] text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-emerald-600" /> Correct
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-rose-500" /> Wrong
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-slate-400" /> Skipped
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Question Review List */}
        {filteredQuestions.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
            <p className="text-base font-bold text-[#172554]">
              {activeFilter === "wrong" && wrongCount === 0
                ? "Koi galat question nahi hai — 100% accuracy!"
                : "Is filter me koi question nahi mila."}
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Search clear karein ya &ldquo;All Questions&rdquo; tab dekhein.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveFilter("all");
              }}
              className="mt-4 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 cursor-pointer"
            >
              Show All Questions
            </button>
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            {filteredQuestions.map((item) => {
              const meta = STATUS_META[item.status];
              const StatusIcon = meta.icon;

              return (
                <article
                  key={item.id}
                  id={`result-question-${item.number}`}
                  className={`scroll-mt-6 rounded-2xl border border-l-4 bg-white p-5 shadow-sm transition ${meta.borderAccent} ${
                    highlight === item.number
                      ? "border-blue-500 ring-2 ring-blue-100"
                      : "border-slate-200"
                  }`}
                >
                  {/* Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-500">
                      <span className="flex h-6 min-w-6 items-center justify-center rounded-md bg-slate-100 px-1.5 text-xs font-extrabold text-[#172554]">
                        Q{item.number}
                      </span>
                      Question {item.number} of {totalQuestions}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${meta.badgeClass}`}
                    >
                      <StatusIcon size={13} aria-hidden="true" />
                      {meta.label} · {meta.labelHi}
                    </span>
                  </div>

                  {/* Question Text */}
                  <div className="mt-3.5">
                    {(lang === "both" || lang === "en") && item.questionEn && (
                      <p className="text-base font-bold leading-snug text-slate-900">
                        {item.questionEn}
                      </p>
                    )}
                    {(lang === "both" || lang === "hi") &&
                      item.questionHi &&
                      (lang === "hi" || item.questionHi !== item.questionEn) && (
                        <p className="mt-1 text-sm font-medium leading-relaxed text-slate-700">
                          {item.questionHi}
                        </p>
                      )}
                  </div>

                  {/* Answer Comparison */}
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div
                      className={`rounded-xl border p-3.5 ${
                        item.status === "correct"
                          ? "border-emerald-200 bg-emerald-50/70"
                          : item.status === "wrong"
                            ? "border-rose-200 bg-rose-50/70"
                            : "border-slate-200 bg-slate-50"
                      }`}
                    >
                      <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-500">
                        <StatusIcon
                          size={13}
                          className={
                            item.status === "correct"
                              ? "text-emerald-600"
                              : item.status === "wrong"
                                ? "text-rose-600"
                                : "text-slate-500"
                          }
                          aria-hidden="true"
                        />
                        Your Answer · आपका उत्तर
                      </p>

                      {item.attempted ? (
                        <div className="mt-1.5">
                          {(lang === "both" || lang === "en") && item.selectedOptionEn && (
                            <p className="text-sm font-semibold text-slate-900">
                              {item.selectedOptionEn}
                            </p>
                          )}
                          {(lang === "both" || lang === "hi") &&
                            item.selectedOptionHi &&
                            (lang === "hi" ||
                              item.selectedOptionHi !== item.selectedOptionEn) && (
                              <p className="text-sm text-slate-700">
                                {item.selectedOptionHi}
                              </p>
                            )}
                        </div>
                      ) : (
                        <p className="mt-1.5 text-sm font-medium italic text-slate-500">
                          Not Attempted · प्रयास नहीं किया
                        </p>
                      )}
                    </div>

                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5">
                      <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-emerald-700">
                        <CheckCircle2 size={13} aria-hidden="true" />
                        Correct Answer · सही उत्तर
                      </p>

                      <div className="mt-1.5">
                        {(lang === "both" || lang === "en") && item.correctOptionEn && (
                          <p className="text-sm font-semibold text-emerald-950">
                            {item.correctOptionEn}
                          </p>
                        )}
                        {(lang === "both" || lang === "hi") &&
                          item.correctOptionHi &&
                          (lang === "hi" ||
                            item.correctOptionHi !== item.correctOptionEn) && (
                            <p className="text-sm text-emerald-800">
                              {item.correctOptionHi}
                            </p>
                          )}
                      </div>
                    </div>
                  </div>

                  {/* Explanation */}
                  {(item.explanationEn || item.explanationHi) && (
                    <div className="mt-3.5 flex items-start gap-2.5 rounded-xl border border-blue-100 bg-blue-50/70 p-3.5">
                      <Lightbulb
                        size={16}
                        className="mt-0.5 shrink-0 text-blue-600"
                        aria-hidden="true"
                      />
                      <div className="min-w-0 text-xs leading-6 text-slate-700 sm:text-sm">
                        <p className="text-[11px] font-bold uppercase tracking-wide text-blue-700">
                          Explanation · व्याख्या
                        </p>
                        {(lang === "both" || lang === "en") && item.explanationEn && (
                          <p className="mt-0.5">{item.explanationEn}</p>
                        )}
                        {(lang === "both" || lang === "hi") &&
                          item.explanationHi &&
                          (lang === "hi" ||
                            item.explanationHi !== item.explanationEn) && (
                            <p className="mt-0.5">{item.explanationHi}</p>
                          )}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {/* Bottom Actions */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate(`/class${classNumber}/bihar/mock-test`)}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 cursor-pointer"
            >
              <RotateCcw size={16} aria-hidden="true" />
              Take Another Test
            </button>
            <Link
              to={`/class${classNumber}/bihar/subjects`}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <FileText size={16} aria-hidden="true" />
              Chapter Short Notes
            </Link>
          </div>

          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            <Home size={16} aria-hidden="true" />
            Go Home
          </Link>
        </div>
      </section>
    </main>
  );
}

export default MockTestResult;
