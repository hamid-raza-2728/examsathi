
import { GraduationCap, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

function SelectBoard({ className }) {
  const navigate = useNavigate();

  const boards = [
    {
      name: "Bihar Board",
      description: "Bihar School Examination Board",
      available: true,
      slug: "bihar"
    },
    {
      name: "CBSE",
      description: "Central Board of Secondary Education",
      available: false,
      slug: "cbse"
    },
    {
      name: "UP Board",
      description: "Uttar Pradesh Board",
      available: false,
      slug: "up"
    },
    {
      name: "Other Boards",
      description: "More state boards coming soon",
      available: false,
      slug: "other"
    }
  ];

  const handleBoardSelect = (board) => {
    if (!board.available) return;

    localStorage.setItem("selectedBoard", board.slug);

    navigate(`/class${className}/${board.slug}`);
  };

  return (
    <section className="min-h-screen bg-[#F8FAFC] px-4 py-10 sm:px-6 sm:py-14">
      <div className="max-w-5xl mx-auto">

        <div className="mb-8 text-center sm:mb-10">
          <div className="inline-flex bg-blue-100 p-4 rounded-2xl mb-5">
            <GraduationCap size={35} className="text-blue-600" />
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-[#172554]">
            Select Your Board
          </h1>

          <p className="text-gray-500 mt-3">
            Choose your education board to explore Class {className} study resources.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {boards.map((board) => (
            <button
              key={board.slug}
              onClick={() => handleBoardSelect(board)}
              disabled={!board.available}
              className={`text-left bg-white border rounded-xl p-6 transition-all duration-300
                ${board.available
                  ? "border-gray-200 hover:border-blue-500 hover:shadow-lg cursor-pointer"
                  : "border-gray-100 opacity-60 cursor-not-allowed"
                }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-[#172554]">
                    {board.name}
                  </h2>

                  <p className="text-sm text-gray-500 mt-2">
                    {board.description}
                  </p>
                </div>

                <ArrowRight className="text-blue-600" size={22} />
              </div>

              <p className={`text-xs font-semibold mt-5 ${
                board.available ? "text-green-600" : "text-gray-400"
              }`}>
                {board.available ? "Available Now" : "Coming Soon"}
              </p>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}

export default SelectBoard;
