import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Compass,
  FileText,
  GraduationCap,
  HeartHandshake,
  Sparkles,
  TrendingUp,
} from "lucide-react";

const offerings = [
  {
    icon: ClipboardCheck,
    title: "Bilingual Mock Tests (Full & Chapter-wise)",
    description:
      "Class 10 aur Class 12 ke liye English + Hindi me full-length aur 30-question chapter-wise objective tests — timer, instant score aur question-by-question review ke saath.",
  },
  {
    icon: FileText,
    title: "Hindi Short Notes PDFs",
    description:
      "Exam se pehle tezi se revision ke liye har subject ke crisp, exam-focused Hindi short notes aur important formulas ke downloadable PDFs.",
  },
  {
    icon: BookOpen,
    title: "Previous Year Papers & Study Guides",
    description:
      "Bihar Board ke pichhle saalon ke question papers, subject-wise study roadmaps, daily checklist aur practical board exam tips — sab ek hi jagah.",
  },
  {
    icon: TrendingUp,
    title: "Saved Profile & Result Tracking",
    description:
      "Apna free account banakar aap apne mock test scores aur attempt history save rakh sakte hain, taaki har test ke saath apni improvement dekh sakein.",
  },
];

const values = [
  {
    title: "Simple & Distraction-Free",
    text: "Bina ads ya confusing links ke seedha wahi study material jo board exams me sach me kaam aata hai.",
  },
  {
    title: "Hindi + English Friendly",
    text: "Bihar Board students ki zaroorat samajhte hue questions aur revision notes aasaan aur saaf bhasha me banaye gaye hain.",
  },
  {
    title: "100% Student-First",
    text: "Har feature is soch ke saath bana hai ki gaon ho ya shehar, har student confidence ke saath apni board exam taiyari kar sake.",
  },
];

export default function About() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-slate-800">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#172554] via-blue-900 to-blue-700 px-4 py-10 text-white sm:px-8 sm:py-14 md:py-16">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-blue-100">
            <Sparkles size={14} aria-hidden="true" />
            About ExamSaathi
          </div>

          <h1 className="mx-auto max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl">
            Board Exam Preparation, Made Clear and Accessible for Every Student.
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg">
            ExamSaathi ek student-focused learning platform hai jo Bihar Board
            Class 10 aur Class 12 ke students ko sahi direction, structured
            practice aur exam-ready revision material ek hi jagah provide karta
            hai.
          </p>
        </div>
      </section>

      {/* What We Do for Students */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-12">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            What We Do
          </p>
          <h2 className="mt-2 text-2xl font-bold text-[#172554] sm:text-3xl">
            Students ki taiyari ko aasaan banane ke liye hum kya karte hain
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            Board exams ke samay students ko alag-alag websites par bhatakna na
            pade — isliye ExamSaathi par har zaroori cheez systematic tarike se
            rakhi gayi hai.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {offerings.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-300 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon size={24} aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#172554]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why ExamSaathi / Core Values */}
      <section className="border-y border-slate-200 bg-white px-4 py-10 sm:px-8 sm:py-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
              <HeartHandshake size={22} aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#172554]">
                Our Promise to Students
              </h2>
              <p className="text-sm text-slate-500">
                Sahi guidance aur regular practice se har student achhe marks la
                sakta hai.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-xl border border-slate-200 bg-slate-50 p-5"
              >
                <h3 className="font-bold text-[#172554]">{value.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {value.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Note */}
      <section className="mx-auto max-w-5xl px-4 py-10 sm:px-8 sm:py-12">
        <div className="rounded-2xl border border-blue-100 bg-white p-7 shadow-sm sm:p-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-md shadow-blue-200">
              <GraduationCap size={28} aria-hidden="true" />
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                Behind ExamSaathi
              </p>
              <h2 className="mt-1 text-2xl font-bold text-[#172554]">
                Built by Hamid Raza
              </h2>
              <p className="mt-3 leading-7 text-slate-600">
                ExamSaathi ko <strong>Hamid Raza</strong> (B.Tech student, Jamia
                Millia Islamia) ne is soch ke saath banaya hai ki technology ka
                sabse achha upyog students ki madad karne me hai. Hamara lakshya
                hai ki Bihar Board Class 10 aur 12 ke har student ko simple,
                clean aur bharosemand exam preparation platform bilkul aasani se
                mil sake.
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                Aapke suggestions aur feedback humein ExamSaathi ko aur behtar
                banane me madad karte hain.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/class10"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Explore Class 10 <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  to="/class12"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-5 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
                >
                  Explore Class 12 <Compass size={16} aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}