
import { useNavigate, useParams } from "react-router-dom";
import { Clock, FileText, ArrowLeft, Play } from "lucide-react";

function MockTestConfirmation() {
  const navigate = useNavigate();
  const { stream, subject } = useParams();

  const formatName = (value) =>
    value
      .split("-")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

  const subjectName = formatName(subject);
  const streamName = formatName(stream);

  const handleStart = () => {
    navigate(
      `/class12/bihar/mock-test/start/${stream}/${subject}`
    );
  };

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <section className="min-h-screen bg-gray-50 flex items-center justify-center px-5 py-12">
      <div className="bg-white border border-gray-200 rounded-2xl shadow-lg max-w-lg w-full p-8">
        <div className="text-center">

          <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-5">
            <FileText size={32} />
          </div>

          <h1 className="text-2xl md:text-3xl font-bold text-[#172554]">
            Ready to Start?
          </h1>

          <p className="text-gray-500 mt-3">
            You have selected the following subject for your mock test.
          </p>

          <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 mt-7">
            <p className="text-sm text-blue-600 font-medium">
              Selected Stream
            </p>

            <h3 className="text-lg font-semibold text-[#172554]">
              {streamName}
            </h3>

            <p className="text-sm text-blue-600 font-medium mt-3">
              Selected Subject
            </p>

            <h2 className="text-2xl font-bold text-[#172554] mt-1">
              {subjectName}
            </h2>
          </div>

          <div className="flex justify-center gap-6 mt-6 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <Clock size={18} className="text-blue-600" />
              120 Minutes
            </div>

            <div className="flex items-center gap-2">
              <FileText size={18} className="text-blue-600" />
              Mock Test
            </div>
          </div>

          <p className="text-gray-600 mt-7">
            Do you want to start your mock test now?
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <button
              onClick={handleStart}
              className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
            >
              <Play size={18} />
              Yes, Start Test
            </button>

            <button
              onClick={handleBack}
              className="flex-1 flex items-center justify-center gap-2 border border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-100 transition"
            >
              <ArrowLeft size={18} />
              No, Go Back
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}

export default MockTestConfirmation;
