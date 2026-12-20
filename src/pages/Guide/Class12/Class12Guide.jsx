
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  GraduationCap,
  FlaskConical,
  BriefcaseBusiness,
  Palette,
  ArrowRight,
  Target,
} from "lucide-react";

export default function Class12Guide() {
  const [stream, setStream] = useState("science");

  const streams = {
    science: {
      title: "Science",
      hindi: "विज्ञान",
      subjects: ["Physics", "Chemistry", "Mathematics / Biology"],
      careers: ["Engineering", "Medical", "Research", "Computer Science"],
      tips: "Concepts clear karo, numerical practice karo aur formulas regularly revise karo.",
    },
    commerce: {
      title: "Commerce",
      hindi: "वाणिज्य",
      subjects: ["Accountancy", "Business Studies", "Economics"],
      careers: ["B.Com", "CA", "CS", "BBA", "Economics"],
      tips: "Accountancy ki regular practice karo aur business concepts ko examples ke saath samjho.",
    },
    arts: {
      title: "Arts / Humanities",
      hindi: "कला एवं मानविकी",
      subjects: ["History", "Political Science", "Geography"],
      careers: ["Law", "Journalism", "Civil Services", "Psychology"],
      tips: "NCERT ko carefully padho, short notes banao aur answer-writing practice karo.",
    },
  };

  const current = streams[stream];

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-8">

        {/* Hero */}
        <section className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white rounded-2xl p-6 md:p-9">
          <p className="text-blue-100 text-sm font-medium">
            EXAMSAATHI • STUDENT GUIDANCE
          </p>

          <h1 className="text-3xl md:text-4xl font-bold mt-3">
            Class 12 Guidance
          </h1>

          <p className="text-blue-100 mt-3 max-w-xl">
            Board exams ki preparation karo aur apne future ke liye
            sahi opportunities explore karo.
          </p>

          <div className="flex flex-wrap gap-3 mt-5">
            <Link
              to="/class12/bihar/subjects"
              className="bg-white text-blue-700 px-5 py-2.5 rounded-lg font-semibold text-sm"
            >
              Explore Subjects
            </Link>

            <Link
              to="/class12/bihar/mock-test"
              className="border border-white/60 px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-white/10"
            >
              Take Mock Test
            </Link>
          </div>
        </section>

        {/* Stream Explorer */}
        <section className="mt-8">
          <div className="flex items-center gap-2 mb-4">
            <GraduationCap className="text-blue-600" />
            <h2 className="text-xl font-bold text-slate-800">
              Explore Your Stream
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-2 mb-4">
            {[
              { id: "science", label: "Science", icon: FlaskConical },
              { id: "commerce", label: "Commerce", icon: BriefcaseBusiness },
              { id: "arts", label: "Arts", icon: Palette },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.id}
                  onClick={() => setStream(item.id)}
                  className={`p-3 rounded-xl border text-sm font-semibold flex flex-col sm:flex-row items-center justify-center gap-2 transition ${
                    stream === item.id
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-slate-600 border-slate-200 hover:border-blue-400"
                  }`}
                >
                  <Icon size={19} />
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <h3 className="text-lg font-bold text-slate-800">
              {current.title} / {current.hindi}
            </h3>

            <p className="text-sm text-slate-500 mt-1">
              Common subjects
            </p>

            <div className="flex flex-wrap gap-2 mt-3">
              {current.subjects.map((subject) => (
                <span
                  key={subject}
                  className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg text-sm"
                >
                  {subject}
                </span>
              ))}
            </div>

            <div className="border-t border-slate-100 my-4" />

            <h4 className="font-semibold text-slate-800">
              Possible career pathways
            </h4>

            <div className="flex flex-wrap gap-2 mt-3">
              {current.careers.map((career) => (
                <span
                  key={career}
                  className="bg-slate-100 text-slate-700 px-3 py-1.5 rounded-lg text-sm"
                >
                  {career}
                </span>
              ))}
            </div>

            <div className="mt-4 bg-amber-50 rounded-lg p-3 text-sm text-amber-900">
              <strong>Preparation tip:</strong> {current.tips}
            </div>
          </div>
        </section>

        {/* Preparation shortcuts */}
        <section className="mt-8">
          <div className="flex items-center gap-2 mb-4">
            <Target className="text-blue-600" />
            <h2 className="text-xl font-bold text-slate-800">
              Board Exam Preparation
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {[
              {
                title: "Understand the syllabus",
                desc: "Chapter-wise syllabus aur exam pattern check karo.",
              },
              {
                title: "Practice previous papers",
                desc: "Previous year questions solve karke apni preparation check karo.",
              },
              {
                title: "Revise regularly",
                desc: "Short notes aur important concepts revise karo.",
              },
              {
                title: "Take mock tests",
                desc: "Time management aur answer-writing improve karo.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white border border-slate-200 rounded-xl p-4"
              >
                <div className="flex items-center gap-2">
                  <BookOpen size={18} className="text-blue-600" />
                  <h3 className="font-semibold text-slate-800">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm text-slate-500 mt-2">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Resources */}
        <section className="mt-8 bg-white border border-slate-200 rounded-xl p-5">
          <h2 className="text-lg font-bold text-slate-800">
            Class 12 Study Resources
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Apni preparation ke liye resources explore karo.
          </p>

          <div className="flex flex-wrap gap-3 mt-4">
            <Link
              to="/class12/bihar/previous-papers"
              className="text-blue-600 font-semibold text-sm flex items-center gap-1"
            >
              Previous Papers <ArrowRight size={16} />
            </Link>

            <Link
              to="/class12/bihar/mock-test"
              className="text-blue-600 font-semibold text-sm flex items-center gap-1"
            >
              Mock Tests <ArrowRight size={16} />
            </Link>

            <Link
              to="/class12/bihar/subjects"
              className="text-blue-600 font-semibold text-sm flex items-center gap-1"
            >
              Subjects <ArrowRight size={16} />
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
}
