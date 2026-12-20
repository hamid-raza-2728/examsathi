
import { useNavigate } from "react-router-dom";
import {
  Atom,
  Palette,
  BriefcaseBusiness,
  ArrowRight,
  Languages
} from "lucide-react";

function MockTestCard() {
  const navigate = useNavigate();

  const streams = [
    {
      name: "Science",
      description: "Practice core science subjects.",
      icon: Atom,
      color: "blue",
      subjects: ["Physics", "Chemistry", "Mathematics"]
    },
    {
      name: "Arts",
      description: "Prepare for humanities and social science subjects.",
      icon: Palette,
      color: "purple",
      subjects: [
        "History",
        "Geography",
        "Political Science",
        "Economics",
        "Sociology",
        "English",
        "Hindi",
      ]
    },
    {
      name: "Commerce",
      description: "Practice commerce and business subjects.",
      icon: BriefcaseBusiness,
      color: "green",
      subjects: [
        "Accountancy",
        "Business Studies",
        "Economics",
        "Entrepreneurship",
        "English",
        "Hindi",
      ]
    }
  ];

  const languages = [
    "English",
    "Hindi"
  ];


const handleSubjectClick = (subject, stream) => {
  const streamSlug = stream.toLowerCase() === "language"
    ? "languages"
    : stream.toLowerCase();

  const subjectSlug = subject
    .toLowerCase()
    .replaceAll(" ", "-")
    .replaceAll("&", "and");

  navigate(
    `/class12/bihar/mock-test/confirm/${streamSlug}/${subjectSlug}`
  );
};


  const SubjectButton = ({ subject, stream }) => (
  <button
    key={subject}
    onClick={() => handleSubjectClick(subject, stream)}
    className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-xl text-left hover:border-blue-400 hover:bg-blue-50 transition-all group"
  >
    <span className="font-medium text-gray-700 group-hover:text-blue-700">
      {subject}
    </span>

    <ArrowRight
      size={18}
      className="text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all"
    />
  </button>
);
  return (
    <section className="min-h-screen bg-gray-50 px-5 md:px-10 py-14">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-[#172554]">
            Class 12 Mock Tests
          </h1>

          <p className="text-gray-500 mt-3">
            Choose a supported stream subject or a language practice set.
          </p>
        </div>

        {/* Three Streams */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {streams.map((stream) => {
            const Icon = stream.icon;

            return (
              <div
                key={stream.name}
                className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                      stream.color === "blue"
                        ? "bg-blue-50 text-blue-600"
                        : stream.color === "purple"
                        ? "bg-purple-50 text-purple-600"
                        : "bg-green-50 text-green-600"
                    }`}
                  >
                    <Icon size={28} />
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-[#172554]">
                      {stream.name}
                    </h2>
                    <p className="text-xs text-gray-500 mt-1">
                      {stream.subjects.length} Core Subjects
                    </p>
                  </div>
                </div>

                <p className="text-sm text-gray-500 mb-6">
                  {stream.description}
                </p>

                <div className="space-y-3">
                  {stream.subjects.map((subject) => (
                    <SubjectButton
                      key={subject}
                          subject={subject}
                            stream={stream.name}
                    />
                  ))}
                </div>
              </div>
            );
          })}

        </div>

        {/* Languages Section */}
        <div className="mt-14 bg-white border border-gray-200 rounded-2xl p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
              <Languages size={25} />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#172554]">
                Languages
              </h2>
              <p className="text-sm text-gray-500">
                Choose your language subject.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {languages.map((subject) => (
              <SubjectButton
                key={subject}
                    subject={subject}
                    stream="Language"
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default MockTestCard;
