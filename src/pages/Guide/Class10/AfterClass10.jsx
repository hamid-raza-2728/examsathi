
import { useState } from "react";
import {
  FlaskConical, BriefcaseBusiness, Palette, Wrench,
  ArrowRight, GraduationCap, Code, HeartPulse,
  Scale, Building2, BookOpen, CheckCircle2
} from "lucide-react";

const paths = [
  {
    id: "science",
    title: "Science",
    hindi: "विज्ञान",
    icon: FlaskConical,
    color: "blue",
    desc: "Explore technology, mathematics, research and healthcare.",
    subjects: ["Physics", "Chemistry", "Mathematics / Biology"],
    careers: [
      { name: "Engineering", icon: Code },
      { name: "Medical & Healthcare", icon: HeartPulse },
      { name: "Research & Science", icon: FlaskConical }
    ]
  },
  {
    id: "commerce",
    title: "Commerce",
    hindi: "वाणिज्य",
    icon: BriefcaseBusiness,
    color: "emerald",
    desc: "Discover business, finance, accounts and economics.",
    subjects: ["Accountancy", "Business Studies", "Economics"],
    careers: [
      { name: "Chartered Accountancy", icon: Building2 },
      { name: "Banking & Finance", icon: BriefcaseBusiness },
      { name: "Business Management", icon: GraduationCap }
    ]
  },
  {
    id: "arts",
    title: "Arts / Humanities",
    hindi: "कला एवं मानविकी",
    icon: Palette,
    color: "violet",
    desc: "Explore history, society, languages and human behaviour.",
    subjects: ["History", "Political Science", "Geography"],
    careers: [
      { name: "Law", icon: Scale },
      { name: "Civil Services", icon: GraduationCap },
      { name: "Teaching & Journalism", icon: BookOpen }
    ]
  },
  {
    id: "diploma",
    title: "Diploma / Polytechnic",
    hindi: "डिप्लोमा / पॉलिटेक्निक",
    icon: Wrench,
    color: "orange",
    desc: "Build practical and technical skills after Class 10.",
    subjects: ["Engineering Fundamentals", "Workshop Practice", "Technical Drawing"],
    careers: [
      { name: "Technical Fields", icon: Wrench },
      { name: "Junior Engineering Roles", icon: Building2 },
      { name: "Further Technical Studies", icon: GraduationCap }
    ]
  }
];

function AfterClass10() {
  const [selectedPath, setSelectedPath] = useState("science");
  const selected = paths.find(p => p.id === selectedPath) || paths[0];
  const SelectedIcon = selected.icon;

  return (
    <section className="bg-slate-50 px-5 py-16 md:px-12">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 text-blue-700 bg-blue-100 px-4 py-2 rounded-full text-sm font-semibold">
            <GraduationCap size={18} /> CAREER GUIDANCE
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-5">
            What's Next After Class 10?
          </h2>

          <p className="text-slate-500 mt-3 leading-relaxed">
            Explore different streams, discover your interests and
            find the right direction for your future.
          </p>
        </div>

        {/* Stream Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          {paths.map(path => {
            const Icon = path.icon;
            const active = selectedPath === path.id;

            return (
              <button
                key={path.id}
                onClick={() => setSelectedPath(path.id)}
                aria-pressed={active}
                className={`group relative text-left p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                  active
                    ? "bg-white border-blue-500 shadow-md ring-2 ring-blue-100"
                    : "bg-white border-slate-200 hover:border-blue-300"
                }`}
              >
                {active && (
                  <CheckCircle2 className="absolute top-5 right-5 text-blue-600" size={21} />
                )}

                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center bg-${path.color}-100 text-${path.color}-700`}>
                  <Icon size={27} />
                </div>

                <h3 className="text-lg font-bold text-slate-900 mt-5">
                  {path.title}
                </h3>

                <p className="text-sm text-slate-400 mt-1">{path.hindi}</p>

                <p className="text-sm text-slate-600 mt-4 leading-relaxed">
                  {path.desc}
                </p>

                <span className="flex items-center gap-2 text-blue-600 font-semibold text-sm mt-5">
                  Explore <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Stream */}
        <div className="mt-8 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">

          <div className="bg-gradient-to-r from-blue-700 to-indigo-600 p-6 md:p-8 text-white">
            <div className="flex items-center gap-4">
              <div className="bg-white/15 p-3 rounded-2xl">
                <SelectedIcon size={30} />
              </div>
              <div>
                <p className="text-blue-100 text-sm">Selected stream</p>
                <h3 className="text-2xl font-bold">{selected.title}</h3>
                <p className="text-blue-100 text-sm">{selected.hindi}</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 p-6 md:p-8">

            {/* Subjects */}
            <div>
              <h4 className="font-bold text-lg text-slate-900 flex items-center gap-2">
                <BookOpen className="text-blue-600" size={21} />
                What will you study?
              </h4>

              <div className="space-y-3 mt-5">
                {selected.subjects.map(subject => (
                  <div key={subject} className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100">
                    <CheckCircle2 size={18} className="text-blue-600 shrink-0" />
                    <span className="text-sm font-medium text-slate-700">{subject}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Careers */}
            <div>
              <h4 className="font-bold text-lg text-slate-900 flex items-center gap-2">
                <GraduationCap className="text-blue-600" size={22} />
                Career opportunities
              </h4>

              <div className="space-y-3 mt-5">
                {selected.careers.map(({ name, icon: Icon }) => (
                  <div key={name} className="flex items-center gap-3 p-4 rounded-xl bg-blue-50/70 border border-blue-100">
                    <Icon size={20} className="text-blue-600 shrink-0" />
                    <span className="text-sm font-medium text-slate-700">{name}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          <div className="mx-6 md:mx-8 mb-7 p-4 rounded-xl bg-amber-50 border border-amber-100">
            <p className="text-sm text-amber-900 leading-relaxed">
              <strong>Note:</strong> These are general guidance options.
              Check subject availability, course eligibility and your interests
              before choosing a stream.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-10">
          <h3 className="text-xl font-bold text-slate-900">
            Your Future, Your Choice!
          </h3>
          <p className="text-sm text-slate-500 mt-2">
            Choose a path that matches your interests and goals.
          </p>
        </div>

      </div>
    </section>
  );
}

export default AfterClass10;
