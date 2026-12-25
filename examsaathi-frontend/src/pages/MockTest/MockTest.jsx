
import { useNavigate } from "react-router-dom";

function MockTest({ classNumber }) {
  const navigate = useNavigate();

  const subjects = [
    "Mathematics",
    "Science",
    "Social Science",
    "English",
    "Hindi",
    "Urdu",
    "Sanskrit"
  ];

  return (
    <div className="min-h-screen bg-gray-50 px-5 py-10">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold text-blue-950">
          Online Mock Tests
        </h1>

        <p className="text-gray-600 mt-2">
          Class {classNumber} | Select a subject to start your test.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
          {subjects.map((subject) => (
            <div
              key={subject}
              className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm"
            >
              <h2 className="text-xl font-semibold text-gray-800">
                {subject}
              </h2>

              <p className="text-sm text-gray-500 mt-2">
                Objective practice test
              </p>

              <button
                onClick={() =>
                  navigate(
                    `/class${classNumber}/bihar/mock-test/confirm/${encodeURIComponent(subject.toLowerCase().replaceAll(" ", "-"))}`
                  )
                }
                className="mt-5 w-full bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700"
              >
                Start Test
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default MockTest;
