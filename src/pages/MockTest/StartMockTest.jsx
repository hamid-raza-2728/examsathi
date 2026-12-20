
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { apiUrl, getStoredAuth } from "../../lib/api";
import { saveLocalAttempt } from "../../context/AuthContext";
import useMockTestLeaveConfirmation from "./useMockTestLeaveConfirmation";

function StartMockTest({ classNumber }) {
  const { subject, stream } = useParams();
  const navigate = useNavigate();
  const subjectName = subject
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");

  const subjectSlug = subject.toLowerCase().replaceAll("&", "and").replaceAll(" ", "-");
  const subjectCode = classNumber === "12"
    ? `class12-${stream}-${subjectSlug}`
    : `class10-${subjectSlug}`;

  const [questions, setQuestions] = useState([]);

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(120 * 60);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [databaseSubjectId, setDatabaseSubjectId] = useState(null);

  useMockTestLeaveConfirmation(
    !loading && !error && questions.length > 0 && !submitted
  );

  // Fetch questions from database
  useEffect(() => {
    const controller = new AbortController();
    const fetchQuestions = async () => {
      try {
        setLoading(true);
        setError("");

        const subjectResponse = await fetch(
          apiUrl(`/api/subjects/code/${encodeURIComponent(subjectCode)}`),
          {
          signal: controller.signal,
          }
        );

        if (!subjectResponse.ok) {
          throw new Error("This mock test is not available in the question bank yet.");
        }

        const bank = await subjectResponse.json();
        setDatabaseSubjectId(bank.id);
        const response = await fetch(
          apiUrl(`/api/questions/subject/${bank.id}`),
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Could not load questions from the ExamSaathi API.");
        }

        const data = await response.json();

        const formattedQuestions = data.map((q) => ({
          id: q.id,
          questionEn: q.questionEn,
          questionHi: q.questionHi,
          options: [...q.options].sort(
            (a, b) => a.optionOrder - b.optionOrder
          )
        }));

        setQuestions(formattedQuestions);
      } catch (error) {
        if (error.name === "AbortError") return;
        console.error(error);
        setError(error.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    fetchQuestions();
    return () => controller.abort();
  }, [subjectCode]);

  // Submit test
  const handleSubmit = async (showConfirmation = true) => {
    if (submitted) return;

    const unanswered =
      questions.length - Object.keys(answers).length;

    if (showConfirmation) {
      const confirmSubmit = window.confirm(
        `You have ${unanswered} unanswered questions. Are you sure you want to submit?`
      );

      if (!confirmSubmit) return;
    }

    setSubmitted(true);

    try {
      const submission = {
        subjectId: databaseSubjectId,
        answers: questions.map((question, index) => ({
          questionId: question.id,
          selectedOptionOrder:
            answers[index] === undefined
              ? null
              : question.options[answers[index]].optionOrder
        }))
      };

      const storedAuth = getStoredAuth();
      const isServerToken =
        storedAuth?.token && !storedAuth.token.startsWith("local-");

      const response = await fetch(apiUrl("/api/questions/submit"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(isServerToken
            ? { Authorization: `Bearer ${storedAuth.token}` }
            : {}),
        },
        body: JSON.stringify(submission)
      });

      if (!response.ok) {
        throw new Error("Test submission failed. Please try again.");
      }

      const result = await response.json();

      // Logged-in user ka result uske profile ke liye save karo.
      if (storedAuth?.user) {
        saveLocalAttempt({
          id: `local-${Date.now()}`,
          userEmail: storedAuth.user.email,
          subjectName,
          score: result.score,
          totalQuestions: result.totalQuestions,
          attemptedQuestions: Object.keys(answers).length,
          submittedAt: new Date().toISOString(),
        });
      }

      navigate(
        `/class${classNumber}/bihar/mock-test/result`,
        {
          state: {
            subject: subjectName,
            result,
            answers
          }
        }
      );

    } catch (error) {
      console.error(error);
      alert(error.message);
      setSubmitted(false);
    }
  };

  // Timer
  useEffect(() => {
    if (
      submitted ||
      loading ||
      error ||
      questions.length === 0
    ) {
      return;
    }

    if (timeLeft <= 0) {
      handleSubmit(false);
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, submitted, loading, error, questions.length]);

  // Select answer
  const handleAnswer = (optionIndex) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion]: optionIndex
    }));
  };

  // Format timer
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-xl font-semibold">
          Loading questions...
        </h2>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-red-600">
            {error}
          </h2>

          <button
            onClick={() => window.location.reload()}
            className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // No questions
  if (questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-xl font-semibold">
          Questions are not available for this subject.
        </h2>
      </div>
    );
  }

  const question = questions[currentQuestion];

  // Subject-wise question language
  const normalizedSubject = subjectName.toLowerCase();

  const isHindiOnly = ["hindi", "sanskrit"].includes(
    normalizedSubject
  );

  const isSingleLanguage = [
    "hindi",
    "sanskrit",
    "urdu",
    "english"
  ].includes(normalizedSubject);

  const questionText = isHindiOnly
    ? question.questionHi
    : question.questionEn;

  // Options
  const optionList = question.options.map((option) =>
    isHindiOnly ? option.optionHi : option.optionEn
  );

  return (
    <div className="min-h-screen bg-gray-50 px-5 py-8">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-blue-950">
              {subjectName} Mock Test
            </h1>

            <p className="text-gray-500 mt-1">
              Class {classNumber}
            </p>
          </div>

          <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-lg font-bold">
            {formatTime(timeLeft)}
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white border rounded-xl p-6 shadow-sm">

          <div className="flex justify-between items-center mb-6">
            <h2 className="font-semibold text-gray-700">
              Question {currentQuestion + 1} of {questions.length}
            </h2>

            <span className="text-sm text-green-600 font-medium">
              +1 Mark
            </span>
          </div>

          {/* Question */}
          <div className="mb-6">
            {isSingleLanguage ? (
              <h3 className="text-lg font-semibold text-gray-900">
                {questionText}
              </h3>
            ) : (
              <>
                <h3 className="text-lg font-semibold text-gray-900">
                  {question.questionEn}
                </h3>

                <h3 className="text-lg font-semibold text-gray-800 mt-3">
                  {question.questionHi}
                </h3>
              </>
            )}
          </div>

          {/* Options */}
          <div className="space-y-3">
            {optionList.map((option, index) => {
              const isSelected =
                answers[currentQuestion] === index;

              const hindiOption = question.options[index].optionHi;

              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  className={`w-full text-left border rounded-lg p-4 transition ${
                    isSelected
                      ? "border-blue-600 bg-blue-50"
                      : "border-gray-200 hover:border-blue-400"
                  }`}
                >
                  <div className="font-medium">
                    {String.fromCharCode(65 + index)}. {option}
                  </div>

                  {!isSingleLanguage && (
                    <div className="text-gray-600 mt-1">
                      {hindiOption}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Previous / Next / Submit */}
          <div className="flex justify-between gap-3 mt-8">
            <button
              onClick={() =>
                setCurrentQuestion((prev) => prev - 1)
              }
              disabled={currentQuestion === 0}
              className="px-5 py-2 rounded-lg border disabled:opacity-40"
            >
              Previous
            </button>

            {currentQuestion === questions.length - 1 ? (
              <button
                onClick={() => handleSubmit(true)}
                disabled={submitted}
                className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50"
              >
                Submit Test
              </button>
            ) : (
              <button
                onClick={() =>
                  setCurrentQuestion((prev) => prev + 1)
                }
                className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
              >
                Next
              </button>
            )}
          </div>
        </div>

        {/* Question Palette */}
        <div className="bg-white border rounded-xl p-6 mt-6">
          <h2 className="font-bold text-gray-800 mb-4">
            Question Palette
          </h2>

          <div className="flex flex-wrap gap-3">
            {questions.map((q, index) => {
              const isAnswered = answers[index] !== undefined;
              const isCurrent = currentQuestion === index;

              return (
                <button
                  key={q.id}
                  onClick={() => setCurrentQuestion(index)}
                  className={`w-10 h-10 rounded-lg font-semibold ${
                    isCurrent
                      ? "bg-blue-600 text-white"
                      : isAnswered
                        ? "bg-green-500 text-white"
                        : "bg-gray-200 text-gray-700"
                  }`}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-4 text-sm mt-5">
            <span>🔵 Current</span>
            <span>🟢 Answered</span>
            <span>⚪ Not Answered</span>
          </div>
        </div>

      </div>
    </div>
  );
}

export default StartMockTest;
