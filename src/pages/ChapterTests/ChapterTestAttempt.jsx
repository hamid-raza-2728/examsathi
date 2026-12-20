import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getChapters,
  getSubjectInfo,
  selectChapterQuestions,
} from "../../data/chapters";
import { apiRequest, getStoredAuth } from "../../lib/api";
import class12Streams from "../../data/class12/streams";
import { saveLocalAttempt } from "../../context/AuthContext";
import useMockTestLeaveConfirmation from "../MockTest/useMockTestLeaveConfirmation";

const TEST_SECONDS = 30 * 60;

function ChapterTestAttempt({ classNumber }) {
  const { subject, chapterIndex } = useParams();
  const navigate = useNavigate();
  const info = getSubjectInfo(classNumber, subject);
  const chapters = getChapters(classNumber, subject);
  const chapter = chapters[Number(chapterIndex)];

  const questions = useMemo(
    () =>
      chapter
        ? selectChapterQuestions(classNumber, subject, chapter, 30)
        : [],
    [classNumber, subject, chapter],
  );

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(TEST_SECONDS);
  const [submitted, setSubmitted] = useState(false);

  useMockTestLeaveConfirmation(questions.length > 0 && !submitted);

  const subjectName = info?.subject || subject;
  const chapterName = chapter?.heading || `Chapter ${Number(chapterIndex) + 1}`;

  const finish = (confirmFirst) => {
    if (submitted) return;
    const unanswered = questions.length - Object.keys(answers).length;
    if (confirmFirst) {
      const ok = window.confirm(
        `You have ${unanswered} unanswered questions. Are you sure you want to submit?`,
      );
      if (!ok) return;
    }
    setSubmitted(true);

    const storedAuth = getStoredAuth();
    if (storedAuth?.user) {
      const score = questions.reduce(
        (total, q, i) => total + (answers[i] === q.correctAnswer ? 1 : 0),
        0,
      );
      const attemptedQuestions = Object.keys(answers).length;
      saveLocalAttempt({
        id: `chapter-${Date.now()}`,
        userEmail: storedAuth.user.email,
        subjectName: `${subjectName} — ${chapterName}`,
        score,
        totalQuestions: questions.length,
        attemptedQuestions,
        submittedAt: new Date().toISOString(),
      });

      const isServerToken =
        storedAuth.token && !storedAuth.token.startsWith("local-");
      if (isServerToken) {
        const subjectSlug = subject.toLowerCase().replaceAll(" ", "-");
        const matchedStream =
          classNumber === "12"
            ? class12Streams.find((s) =>
                s.subjects.some(
                  (name) => name.toLowerCase().replaceAll(" ", "-") === subjectSlug,
                ),
              )
            : null;
        const subjectCode =
          classNumber === "12" && matchedStream
            ? `class12-${matchedStream.id}-${subjectSlug}`
            : `class${classNumber}-${subjectSlug}`;

        apiRequest("/api/auth/me/chapter-attempts", {
          method: "POST",
          token: storedAuth.token,
          body: JSON.stringify({
            subjectCode,
            subjectName,
            classNumber,
            chapterName,
            score,
            totalQuestions: questions.length,
            attemptedQuestions,
          }),
        }).catch(() => {
          // Local copy already saved if server request fails.
        });
      }
    }

    navigate(`/class${classNumber}/bihar/mock-test/result`, {
      state: {
        subject: `${subjectName} · ${chapterName}`,
        questions,
        answers,
      },
    });
  };

  useEffect(() => {
    if (submitted || questions.length === 0) return;
    if (timeLeft <= 0) {
      finish(false);
      return;
    }
    const timer = setTimeout(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, submitted, questions.length]);

  if (!chapter || questions.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <h2 className="text-xl font-semibold text-slate-800">
          Is chapter ke prashn abhi uplabdh nahi hain.
        </h2>
        <button
          onClick={() => navigate(`/class${classNumber}/bihar/chapter-tests/${subject}`)}
          className="mt-4 rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white hover:bg-blue-700"
        >
          Chapters par wapas jao
        </button>
      </div>
    );
  }

  const question = questions[current];
  const sameText = question.questionEn === question.questionHi;
  const formatTime = (seconds) =>
    `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-5">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-blue-950">
              {subjectName} — Chapter Test
            </h1>
            <p className="mt-1 text-slate-600">{chapterName}</p>
          </div>
          <div className="rounded-lg bg-blue-100 px-4 py-2 font-bold text-blue-800">
            {formatTime(timeLeft)}
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-semibold text-slate-700">
              Question {current + 1} of {questions.length}
            </h2>
            <span className="text-sm font-medium text-green-600">+1 Mark</span>
          </div>

          <h3 className="text-lg font-semibold text-slate-900">{question.questionEn}</h3>
          {!sameText && question.questionHi && (
            <h3 className="mt-2 text-lg font-medium text-slate-700">{question.questionHi}</h3>
          )}

          <div className="mt-6 space-y-3">
            {question.optionsEn.map((option, index) => {
              const selected = answers[current] === index;
              return (
                <button
                  key={index}
                  onClick={() =>
                    setAnswers((prev) => ({ ...prev, [current]: index }))
                  }
                  className={`w-full rounded-lg border p-4 text-left transition ${
                    selected
                      ? "border-blue-600 bg-blue-50"
                      : "border-slate-200 hover:border-blue-400"
                  }`}
                >
                  <div className="font-medium">
                    {String.fromCharCode(65 + index)}. {option}
                  </div>
                  {!sameText && question.optionsHi[index] && question.optionsHi[index] !== option && (
                    <div className="mt-1 text-slate-600">{question.optionsHi[index]}</div>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-8 flex justify-between gap-3">
            <button
              onClick={() => setCurrent((prev) => prev - 1)}
              disabled={current === 0}
              className="rounded-lg border border-slate-300 px-5 py-2.5 font-medium disabled:opacity-40"
            >
              Previous
            </button>
            {current === questions.length - 1 ? (
              <button
                onClick={() => finish(true)}
                disabled={submitted}
                className="rounded-lg bg-green-600 px-5 py-2.5 font-semibold text-white hover:bg-green-700 disabled:opacity-50"
              >
                Submit Test
              </button>
            ) : (
              <button
                onClick={() => setCurrent((prev) => prev + 1)}
                className="rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white hover:bg-blue-700"
              >
                Next
              </button>
            )}
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 font-bold text-slate-800">Question Palette</h2>
          <div className="flex flex-wrap gap-2.5">
            {questions.map((q, index) => (
              <button
                key={q.id}
                onClick={() => setCurrent(index)}
                className={`h-10 w-10 rounded-lg font-semibold ${
                  current === index
                    ? "bg-blue-600 text-white"
                    : answers[index] !== undefined
                      ? "bg-green-500 text-white"
                      : "bg-slate-200 text-slate-700"
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-600">
            <span>🔵 Current</span>
            <span>🟢 Answered</span>
            <span>⚪ Not Answered</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChapterTestAttempt;
