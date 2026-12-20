import { useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  CheckCircle2,
  CircleSlash,
  Home,
  RotateCcw,
  Search,
  XCircle,
} from "lucide-react";

const SECTIONS = [
  {
    key: "correct",
    label: "Correct",
    labelHi: "सही",
    badgeClass: "bg-green-100 text-green-800",
    chipClass: "bg-green-600 text-white",
    icon: CheckCircle2,
  },
  {
    key: "wrong",
    label: "Wrong",
    labelHi: "गलत",
    badgeClass: "bg-red-100 text-red-800",
    chipClass: "bg-red-500 text-white",
    icon: XCircle,
  },
  {
    key: "skipped",
    label: "Not Attempted",
    labelHi: "प्रयास नहीं किया",
    badgeClass: "bg-slate-200 text-slate-700",
    chipClass: "bg-slate-400 text-white",
    icon: CircleSlash,
  },
];

function MockTestResult({ classNumber }) {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("all");
  const [query, setQuery] = useState("");
  const [highlight, setHighlight] = useState(null);

  const review = useMemo(() => {
    if (!state) return null;
    if (!state.result && Array.isArray(state.questions)) {
      // Chapter test (local) ka result yahin banta hai.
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
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
        <h2 className="text-xl font-semibold text-slate-800">
          No test result found.
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Result dekhne ke liye pehle ek mock test submit karo.
        </p>
        <button
          onClick={() => navigate(`/class${classNumber || "10"}/bihar/mock-test`)}
          className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white hover:bg-blue-700"
        >
          Go to Mock Tests
        </button>
      </div>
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

  const percentage = totalQuestions
    ? ((correctCount / totalQuestions) * 100).toFixed(1)
    : "0.0";
  const accuracy = attemptedCount
    ? ((correctCount / attemptedCount) * 100).toFixed(1)
    : "0.0";

  const counts = {
    all: totalQuestions,
    correct: correctCount,
    wrong: wrongCount,
    skipped: skippedCount,
  };

  const grouped = SECTIONS.map((section) => ({
    ...section,
    questions: review.filter((item) => item.status === section.key),
  }));

  const normalizedQuery = query.trim().toLowerCase();
  const matchesQuery = (item) =>
    !normalizedQuery ||
    item.questionEn?.toLowerCase().includes(normalizedQuery) ||
    item.questionHi?.toLowerCase().includes(normalizedQuery);

  const visibleGroups = grouped
    .filter((group) => activeTab === "all" || group.key === activeTab)
    .map((group) => ({ ...group, questions: group.questions.filter(matchesQuery) }));

  const jumpToQuestion = (item) => {
    setActiveTab("all");
    setQuery("");
    setHighlight(item.number);
    window.setTimeout(() => {
      document
        .getElementById(`result-question-${item.number}`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 60);
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-5">
      <div className="mx-auto max-w-4xl">
        {/* Score summary */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-blue-950 sm:text-3xl">
                Test Completed
              </h1>
              <p className="mt-1 text-slate-600">
                {subject} · Class {classNumber} Mock Test Result
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-500">Your Score</p>
              <p className="text-4xl font-bold text-blue-700">
                {correctCount}
                <span className="text-xl text-slate-500">/{totalQuestions}</span>
              </p>
              <p className="mt-1 font-semibold text-slate-700">{percentage}%</p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-lg bg-green-50 px-4 py-3">
              <p className="text-2xl font-bold text-green-700">{correctCount}</p>
              <p className="text-sm text-slate-600">Correct · सही</p>
            </div>
            <div className="rounded-lg bg-red-50 px-4 py-3">
              <p className="text-2xl font-bold text-red-600">{wrongCount}</p>
              <p className="text-sm text-slate-600">Wrong · गलत</p>
            </div>
            <div className="rounded-lg bg-slate-100 px-4 py-3">
              <p className="text-2xl font-bold text-slate-700">{skippedCount}</p>
              <p className="text-sm text-slate-600">Not Attempted · छोड़े गए</p>
            </div>
            <div className="rounded-lg bg-blue-50 px-4 py-3">
              <p className="text-2xl font-bold text-blue-700">{accuracy}%</p>
              <p className="text-sm text-slate-600">Accuracy · सटीकता</p>
            </div>
          </div>
        </div>

        {/* Find a question: tabs + search + number jump */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-bold text-blue-950">
            Apna question dhundho <span className="font-medium text-slate-500">· Find your question</span>
          </h2>

          <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Result sections">
            {[
              { key: "all", label: "All Questions", labelHi: "सभी" },
              ...SECTIONS,
            ].map((tab) => (
              <button
                key={tab.key}
                role="tab"
                aria-selected={activeTab === tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                  activeTab === tab.key
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {tab.label} · {tab.labelHi} ({counts[tab.key]})
              </button>
            ))}
          </div>

          <div className="relative mt-4">
            <Search
              size={18}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Question search karo — jaise: photosynthesis, संधि, capital…"
              aria-label="Search questions"
              className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <p className="mb-2 mt-5 text-sm font-medium text-slate-600">
            Question number par click karo, seedha wahi question khul jayega:
          </p>
          <div className="flex flex-wrap gap-2">
            {review.map((item) => {
              const section = SECTIONS.find((entry) => entry.key === item.status);
              return (
                <button
                  key={item.id}
                  onClick={() => jumpToQuestion(item)}
                  title={`${section.label} — Question ${item.number}`}
                  aria-label={`Go to question ${item.number}, ${section.label}`}
                  className={`h-9 w-9 rounded-md text-sm font-semibold transition ${
                    highlight === item.number
                      ? "bg-blue-700 text-white ring-2 ring-blue-300"
                      : section.chipClass
                  } hover:opacity-85`}
                >
                  {item.number}
                </button>
              );
            })}
          </div>
          <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-600">
            <span><span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-green-600" />Correct</span>
            <span><span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-red-500" />Wrong</span>
            <span><span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-slate-400" />Not Attempted</span>
            <span><span className="mr-1 inline-block h-2.5 w-2.5 rounded-sm bg-blue-700" />Selected</span>
          </div>
        </div>

        {/* Sections */}
        {visibleGroups.every((group) => group.questions.length === 0) ? (
          <div className="mt-6 rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <p className="font-semibold text-slate-700">Koi question nahi mila.</p>
            <p className="mt-1 text-sm text-slate-500">
              Search badal kar dekho ya upar se dusra section chuno.
            </p>
            <button
              onClick={() => {
                setQuery("");
                setActiveTab("all");
              }}
              className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Saare questions dikhao
            </button>
          </div>
        ) : (
          visibleGroups.map(
            (group) =>
              group.questions.length > 0 && (
                <section key={group.key} className="mt-6">
                  <div className="flex flex-wrap items-center gap-3 px-1">
                    <group.icon
                      size={22}
                      className={
                        group.key === "correct"
                          ? "text-green-600"
                          : group.key === "wrong"
                            ? "text-red-500"
                            : "text-slate-500"
                      }
                    />
                    <h2 className="text-xl font-bold text-blue-950">
                      {group.label} · {group.labelHi}
                    </h2>
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${group.badgeClass}`}>
                      {group.questions.length}
                      {normalizedQuery || activeTab === "all"
                        ? ` / ${counts[group.key]}`
                        : ""}
                    </span>
                  </div>

                  <div className="mt-3 space-y-4">
                    {group.questions.map((item) => (
                      <article
                        key={item.id}
                        id={`result-question-${item.number}`}
                        className={`scroll-mt-6 rounded-xl border bg-white p-5 shadow-sm ${
                          highlight === item.number
                            ? "border-blue-600 ring-2 ring-blue-200"
                            : "border-slate-200"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-bold text-slate-800">
                            Question {item.number}
                          </h3>
                          <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${group.badgeClass}`}>
                            {group.label}
                          </span>
                        </div>

                        <p className="mt-3 font-semibold text-slate-900">{item.questionEn}</p>
                        {item.questionHi && item.questionHi !== item.questionEn && (
                          <p className="mt-1 font-medium text-slate-700">{item.questionHi}</p>
                        )}

                        <div className="mt-4 grid gap-3 sm:grid-cols-2">
                          <div
                            className={`rounded-lg px-4 py-3 ${
                              item.status === "correct"
                                ? "bg-green-50"
                                : item.status === "wrong"
                                  ? "bg-red-50"
                                  : "bg-slate-100"
                            }`}
                          >
                            <p className="text-xs font-semibold text-slate-500">
                              Your Answer · आपका उत्तर
                            </p>
                            <p className="mt-1 text-sm font-semibold text-slate-800">
                              {item.attempted
                                ? item.selectedOptionEn || item.selectedOptionHi
                                : "Not Attempted · प्रयास नहीं किया"}
                            </p>
                            {item.attempted && item.selectedOptionHi && item.selectedOptionEn && (
                              <p className="text-sm text-slate-600">{item.selectedOptionHi}</p>
                            )}
                          </div>

                          <div className="rounded-lg bg-green-50 px-4 py-3">
                            <p className="text-xs font-semibold text-slate-500">
                              Correct Answer · सही उत्तर
                            </p>
                            <p className="mt-1 text-sm font-semibold text-green-800">
                              {item.correctOptionEn || item.correctOptionHi}
                            </p>
                            {item.correctOptionHi && item.correctOptionEn && (
                              <p className="text-sm text-green-700">{item.correctOptionHi}</p>
                            )}
                          </div>
                        </div>

                        {(item.explanationEn || item.explanationHi) && (
                          <div className="mt-4 rounded-lg bg-blue-50 px-4 py-3">
                            <p className="text-xs font-semibold text-slate-500">
                              Explanation · व्याख्या
                            </p>
                            {item.explanationEn && (
                              <p className="mt-1 text-sm text-slate-700">{item.explanationEn}</p>
                            )}
                            {item.explanationHi && (
                              <p className="mt-1 text-sm text-slate-700">{item.explanationHi}</p>
                            )}
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                </section>
              ),
          )
        )}

        {/* Actions */}
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            onClick={() => navigate(`/class${classNumber}/bihar/mock-test`)}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
          >
            <RotateCcw size={18} /> Take Another Test
          </button>
          <Link
            to="/"
            className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50"
          >
            <Home size={18} /> Go Home
          </Link>
          <Link
            to="/profile"
            className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50"
          >
            My Saved Results
          </Link>
        </div>
      </div>
    </div>
  );
}

export default MockTestResult;
