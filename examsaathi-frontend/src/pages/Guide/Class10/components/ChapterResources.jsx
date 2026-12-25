
import { useState } from "react";
import {
  Calculator, FlaskConical, Globe, Languages,
  Search, PlayCircle, FileText, ClipboardList,
  ChevronDown, BookOpen
} from "lucide-react";
import { Link } from "react-router-dom";

const subjects = [
  {
    id: "math",
    nameEn: "Mathematics",
    nameHi: "गणित",
    icon: Calculator,
    chapters: [
      ["Real Numbers", "वास्तविक संख्याएँ"],
      ["Polynomials", "बहुपद"],
      ["Pair of Linear Equations", "दो चरों वाले रैखिक समीकरण"],
      ["Quadratic Equations", "द्विघात समीकरण"],
      ["Arithmetic Progressions", "समांतर श्रेढ़ियाँ"],
      ["Triangles", "त्रिभुज"]
    ]
  },
  {
    id: "science",
    nameEn: "Science",
    nameHi: "विज्ञान",
    icon: FlaskConical,
    chapters: [
      ["Chemical Reactions and Equations", "रासायनिक अभिक्रियाएँ एवं समीकरण"],
      ["Acids, Bases and Salts", "अम्ल, क्षारक एवं लवण"],
      ["Metals and Non-metals", "धातु एवं अधातु"],
      ["Life Processes", "जैव प्रक्रम"],
      ["Control and Coordination", "नियंत्रण एवं समन्वय"],
      ["Light: Reflection and Refraction", "प्रकाश: परावर्तन तथा अपवर्तन"]
    ]
  },
  {
    id: "sst",
    nameEn: "Social Science",
    nameHi: "सामाजिक विज्ञान",
    icon: Globe,
    chapters: [
      ["Resources and Development", "संसाधन एवं विकास"],
      ["Forest and Wildlife Resources", "वन एवं वन्य जीव संसाधन"],
      ["Agriculture", "कृषि"],
      ["Power Sharing", "सत्ता की साझेदारी"],
      ["Federalism", "संघवाद"],
      ["Development", "विकास"]
    ]
  },
  {
    id: "hindi",
    nameEn: "Hindi",
    nameHi: "हिंदी",
    icon: Languages,
    chapters: [
      ["Prose", "गद्य खंड"],
      ["Poetry", "पद्य खंड"],
      ["Grammar", "व्याकरण"],
      ["Essay Writing", "निबंध लेखन"],
      ["Letter Writing", "पत्र लेखन"],
      ["Reading Comprehension", "अपठित गद्यांश"]
    ]
  },
  {
    id: "english",
    nameEn: "English",
    nameHi: "अंग्रेज़ी",
    icon: Languages,
    chapters: [
      ["Prose", "गद्य"],
      ["Poetry", "पद्य"],
      ["Grammar", "व्याकरण"],
      ["Essay Writing", "निबंध लेखन"],
      ["Letter Writing", "पत्र लेखन"],
      ["Reading Comprehension", "अपठित गद्यांश"]
    ]
  },
  {
    id: "sanskrit",
    nameEn: "Sanskrit",
    nameHi: "संस्कृत",
    icon: Languages,
    chapters: [
      ["Prose", "गद्य"],
      ["Poetry", "पद्य"],
      ["Grammar", "व्याकरण"],
      ["Translation", "अनुवाद"],
      ["Sentence Formation", "वाक्य रचना"],
      ["Comprehension", "अपठित अवबोधन"]
    ]
  },
  {
    id: "urdu",
    nameEn: "Urdu",
    nameHi: "उर्दू",
    icon: Languages,
    chapters: [
      ["Prose", "नस्र (गद्य)"],
      ["Poetry", "नज़्म और ग़ज़ल"],
      ["Grammar", "क़वायद (व्याकरण)"],
      ["Essay Writing", "मज़मून निगारी"],
      ["Letter Writing", "ख़त निगारी"],
      ["Comprehension", "फ़हम-ए-इबारत"]
    ]
  }
];

function ChapterResources() {
  const [activeSubject, setActiveSubject] = useState("math");
  const [search, setSearch] = useState("");
  const [expandedChapter, setExpandedChapter] = useState(null);

  const selectedSubject = subjects.find(
    subject => subject.id === activeSubject
  );

  const filteredChapters = selectedSubject.chapters.filter(
    ([en, hi]) =>
      en.toLowerCase().includes(search.toLowerCase()) ||
      hi.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="max-w-7xl mx-auto px-5 md:px-12 py-14">

      {/* Heading */}
      <div className="mb-8">
        <p className="text-blue-600 font-semibold text-sm">
          CHAPTER-WISE LEARNING
        </p>

        <h2 className="text-3xl font-bold text-slate-900 mt-2">
          Learn Every Chapter, Step by Step
        </h2>

        <p className="text-slate-600 mt-3">
          Apna subject choose karo aur har chapter ke notes,
          videos aur practice questions ek hi jagah pao.
        </p>
      </div>

      {/* Subject Tabs */}
      <div className="flex flex-wrap gap-3 mb-7">
        {subjects.map(subject => {
          const Icon = subject.icon;

          return (
            <button
              key={subject.id}
              onClick={() => {
                setActiveSubject(subject.id);
                setSearch("");
                setExpandedChapter(null);
              }}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl font-semibold transition ${
                activeSubject === subject.id
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-white text-slate-700 border border-slate-200 hover:border-blue-400"
              }`}
            >
              <Icon size={19} />
              <span>
                {subject.nameEn} ({subject.nameHi})
              </span>
            </button>
          );
        })}
      </div>

      {/* Search */}
      <div className="relative mb-6 max-w-md">
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          size={20}
        />

        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Chapter search karo..."
          className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Chapters */}
      <div className="space-y-4">
        {filteredChapters.map(([chapterEn, chapterHi], index) => {
          const isExpanded = expandedChapter === chapterEn;

          return (
            <div
              key={chapterEn}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm"
            >
              <button
                onClick={() =>
                  setExpandedChapter(isExpanded ? null : chapterEn)
                }
                aria-expanded={isExpanded}
                className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-slate-50 transition"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold shrink-0">
                    {index + 1}
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900">
                      {chapterEn}
                    </h3>
                    <p className="text-sm text-slate-500 mt-1">
                      {chapterHi}
                    </p>
                  </div>
                </div>

                <ChevronDown
                  className={`text-slate-500 transition shrink-0 ${
                    isExpanded ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isExpanded && (
                <div className="border-t border-slate-100 p-5 bg-slate-50">
                  <p className="text-sm text-slate-500 mb-4">
                    Is chapter ke liye apna learning option choose karo:
                  </p>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">

                    <Link
                      to={`/class10/bihar/notes?subject=${activeSubject}&chapter=${encodeURIComponent(chapterEn)}`}
                      className="flex items-center gap-3 bg-white p-4 rounded-xl border hover:border-blue-400 transition"
                    >
                      <FileText className="text-blue-600" />
                      <span className="font-semibold text-sm">
                        Notes dekho
                      </span>
                    </Link>

                    <a
                      href={`https://www.youtube.com/results?search_query=${encodeURIComponent(`Bihar Board Class 10 ${selectedSubject.nameEn} ${chapterEn} explanation`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 bg-white p-4 rounded-xl border hover:border-red-400 transition"
                    >
                      <PlayCircle className="text-red-500" />
                      <span className="font-semibold text-sm">
                        Video dekho
                      </span>
                    </a>

                    <Link
                      to={`/class10/bihar/questions?subject=${activeSubject}&chapter=${encodeURIComponent(chapterEn)}`}
                      className="flex items-center gap-3 bg-white p-4 rounded-xl border hover:border-green-400 transition"
                    >
                      <ClipboardList className="text-green-600" />
                      <span className="font-semibold text-sm">
                        Questions practice karo
                      </span>
                    </Link>

                    <Link
                      to="/class10/bihar/previous-papers"
                      className="flex items-center gap-3 bg-white p-4 rounded-xl border hover:border-purple-400 transition"
                    >
                      <BookOpen className="text-purple-600" />
                      <span className="font-semibold text-sm">
                        PYQ dekho
                      </span>
                    </Link>

                  </div>
                </div>
              )}
            </div>
          );
        })}

        {filteredChapters.length === 0 && (
          <div className="text-center py-12 bg-slate-50 rounded-2xl">
            <Search className="mx-auto text-slate-400 mb-3" size={30} />
            <p className="font-semibold text-slate-700">
              Koi chapter nahi mila!
            </p>
            <p className="text-sm text-slate-500 mt-1">
              Dusra naam search karke dekho.
            </p>
          </div>
        )}
      </div>

      <p className="text-xs text-slate-500 mt-5">
        Note: Chapters ki list abhi example ke liye hai.
        Final syllabus Bihar Board ke latest syllabus ke according update karna hoga.
      </p>

    </section>
  );
}

export default ChapterResources;
