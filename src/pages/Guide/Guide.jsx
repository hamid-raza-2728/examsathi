
import { Link } from "react-router-dom";

const classes = [
  {
    title: "कक्षा 10वीं",
    icon: "📚",
    desc: "Board exam ki preparation karo, Notes aur MCQs padho, aur 10th ke baad apne options samjho.",
    path: "/guide/class10",
    color: "blue",
    button: "Preparation shuru karo",
  },
  {
    title: "कक्षा 12वीं",
    icon: "🎓",
    desc: "Board exams ke saath Stream, College Admission, Scholarships aur Career options ki jaankari pao.",
    path: "/guide/class12",
    color: "violet",
    button: "Apna future explore karo",
  },
];

function Guide() {
  return (
    <div className="min-h-screen bg-slate-50 px-5 py-10 md:px-12">

      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950 via-blue-900 to-violet-800 px-6 py-14 text-center text-white md:py-20">
        <span className="rounded-full bg-white/15 px-4 py-2 text-xs font-semibold tracking-wider">
          YOUR FUTURE STARTS HERE
        </span>

        <h1 className="mt-7 text-3xl font-extrabold leading-tight md:text-5xl">
          सही मार्गदर्शन,
          <br />
          बेहतर भविष्य! 🚀
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-blue-100 md:text-lg">
          Padhai ho ya career ka decision, yahan tumhe
          milegi sahi information aur step-by-step guidance.
        </p>
      </section>

      {/* Class Selection */}
      <section className="mx-auto mt-14 max-w-5xl">
        <h2 className="text-center text-2xl font-bold text-slate-800 md:text-3xl">
          अपनी कक्षा चुनें
        </h2>

        <p className="mt-3 text-center text-sm text-slate-500 md:text-base">
          Apni class select karo aur apni journey shuru karo.
        </p>

        <div className="mt-9 grid gap-6 md:grid-cols-2">
          {classes.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`group rounded-3xl border border-${item.color}-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl md:p-9`}
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-4xl transition group-hover:scale-110">
                {item.icon}
              </div>

              <h3 className="mt-5 text-2xl font-bold text-slate-800">
                {item.title}
              </h3>

              <p className="mt-3 min-h-20 text-sm leading-7 text-slate-500 md:text-base">
                {item.desc}
              </p>

              <span className={`mt-6 inline-flex items-center gap-2 font-bold text-${item.color}-600 transition group-hover:gap-4`}>
                {item.button} →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Guide;
