import { useState } from "react";
import {
  BookOpen,
  BriefcaseBusiness,
  CheckCircle2,
  Compass,
  FlaskConical,
  GraduationCap,
  Palette,
  Sparkles,
  Wrench,
} from "lucide-react";

const streamOptions = [
  {
    id: "science",
    title: "Science",
    hindi: "विज्ञान (PCM / PCB)",
    icon: FlaskConical,
    iconBox: "bg-blue-50 text-blue-700",
    activeTab: "border-blue-600 bg-blue-50/70 ring-2 ring-blue-100",
    bestFor:
      "Jinko Maths, Physics, Chemistry ya Biology pasand hai aur tech, medical ya research field me jaana hai.",
    subjects: [
      "Physics & Chemistry (Compulsory)",
      "Mathematics (PCM) ya Biology (PCB)",
      "English + Hindi / Optional",
    ],
    exams: ["JEE Main / Advanced", "NEET UG", "NDA", "CUET", "BCECE"],
    careers: [
      "Engineering & Software / AI",
      "Doctor (MBBS), Pharmacy & Nursing",
      "Defence (NDA) & Research Scientist",
    ],
  },
  {
    id: "commerce",
    title: "Commerce",
    hindi: "वाणिज्य",
    icon: BriefcaseBusiness,
    iconBox: "bg-emerald-50 text-emerald-700",
    activeTab: "border-emerald-600 bg-emerald-50/70 ring-2 ring-emerald-100",
    bestFor:
      "Jinko business, finance, accounting, banking ya management me interest hai.",
    subjects: [
      "Accountancy",
      "Business Studies (BST)",
      "Economics / Entrepreneurship (EPS)",
    ],
    exams: ["CA Foundation", "CS / CMA", "CUET", "IPMAT", "Banking / SSC"],
    careers: [
      "Chartered Accountant (CA) & Company Secretary",
      "Banking, Finance & Investment",
      "BBA / MBA & Business Management",
    ],
  },
  {
    id: "arts",
    title: "Arts / Humanities",
    hindi: "कला एवं मानविकी",
    icon: Palette,
    iconBox: "bg-indigo-50 text-indigo-700",
    activeTab: "border-indigo-600 bg-indigo-50/70 ring-2 ring-indigo-100",
    bestFor:
      "Jinko History, Polity, Geography, Law, Civil Services, Teaching ya Media me aage badhna hai.",
    subjects: [
      "History & Political Science",
      "Geography / Economics / Sociology",
      "Psychology / Languages",
    ],
    exams: ["CUET", "CLAT (Law)", "UPSC / BPSC (After Graduation)", "B.Ed"],
    careers: [
      "IAS / IPS / BPSC & Government Services",
      "Law (BA LLB) & Judiciary",
      "Journalism, Teaching & Psychology",
    ],
  },
  {
    id: "diploma",
    title: "Polytechnic / ITI",
    hindi: "डिप्लोमा / तकनीकी कोर्स",
    icon: Wrench,
    iconBox: "bg-amber-50 text-amber-700",
    activeTab: "border-amber-600 bg-amber-50/70 ring-2 ring-amber-100",
    bestFor:
      "Jo 10th ke baad jaldi practical technical skill seekhkar job ya direct B.Tech lateral entry chahte hain.",
    subjects: [
      "3-Year Polytechnic Diploma (Civil, Mechanical, Electrical, CS)",
      "1–2 Year ITI Trades (Electrician, Fitter, COPA)",
      "Workshop & Practical Training",
    ],
    exams: ["Bihar Polytechnic (DCECE)", "Bihar ITICAT", "SSC JE / RRB JE"],
    careers: [
      "Junior Engineer (Railway, State & PSU)",
      "Technical Supervisor & Skilled Trades",
      "Direct 2nd-Year B.Tech (Lateral Entry)",
    ],
  },
];

function AfterClass10() {
  const [selectedId, setSelectedId] = useState("science");
  const selected =
    streamOptions.find((item) => item.id === selectedId) || streamOptions[0];
  const SelectedIcon = selected.icon;

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-11">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
          After Class 10 Roadmap
        </p>
        <h2 className="mt-2 text-2xl font-bold text-[#172554] sm:text-3xl">
          10th Ke Baad Kya Chunein?
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
          Dost ya pressure ke hisaab se nahi — apni strength aur interest ke
          hisaab se stream compare karo.
        </p>
      </div>

      {/* Stream Selector Tabs */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {streamOptions.map((option) => {
          const Icon = option.icon;
          const isActive = option.id === selectedId;

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setSelectedId(option.id)}
              aria-pressed={isActive}
              className={`flex items-start gap-3.5 rounded-2xl border p-4 text-left transition cursor-pointer ${
                isActive
                  ? option.activeTab
                  : "border-slate-200 bg-white hover:border-blue-300 hover:shadow-sm"
              }`}
            >
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${option.iconBox}`}
              >
                <Icon size={21} aria-hidden="true" />
              </div>

              <div className="min-w-0">
                <h3 className="font-bold text-[#172554]">{option.title}</h3>
                <p className="mt-0.5 text-xs text-slate-500">{option.hindi}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Stream Detail Card */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 bg-slate-50/80 px-6 py-5 sm:px-7">
          <div className="flex flex-wrap items-center gap-3.5">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl ${selected.iconBox}`}
            >
              <SelectedIcon size={24} aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#172554]">
                {selected.title}{" "}
                <span className="text-sm font-medium text-slate-500">
                  ({selected.hindi})
                </span>
              </h3>
              <p className="mt-1 text-sm text-slate-600">{selected.bestFor}</p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 p-6 md:grid-cols-3 sm:p-7">
          {/* Subjects */}
          <div>
            <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#172554]">
              <BookOpen size={16} className="text-blue-600" aria-hidden="true" />
              Main Subjects
            </h4>
            <ul className="mt-3.5 space-y-2.5">
              {selected.subjects.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <CheckCircle2
                    size={16}
                    className="mt-0.5 shrink-0 text-blue-600"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Careers */}
          <div>
            <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#172554]">
              <GraduationCap
                size={16}
                className="text-emerald-600"
                aria-hidden="true"
              />
              Career Options
            </h4>
            <ul className="mt-3.5 space-y-2.5">
              {selected.careers.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <CheckCircle2
                    size={16}
                    className="mt-0.5 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Entrance Exams */}
          <div>
            <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#172554]">
              <Compass
                size={16}
                className="text-indigo-600"
                aria-hidden="true"
              />
              Key Entrance Exams
            </h4>
            <div className="mt-3.5 flex flex-wrap gap-2">
              {selected.exams.map((exam) => (
                <span
                  key={exam}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700"
                >
                  {exam}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-amber-100 bg-amber-50/70 px-6 py-3.5 text-xs leading-5 text-amber-900 sm:px-7">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <Sparkles size={14} aria-hidden="true" /> Tip:
          </span>{" "}
          Stream choose karne se pehle apne 9th–10th ke strong subjects, interest
          aur career goal ko zaroor dekho. Har stream me achhe career options hain.
        </div>
      </div>
    </section>
  );
}

export default AfterClass10;
