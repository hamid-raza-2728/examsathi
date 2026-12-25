import { useEffect, useState } from "react";
import { apiUrl } from "../lib/api";
import {
  ArrowUpRight,
  Bell,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  FileBadge,
  FileText,
  GraduationCap,
  RefreshCw,
  Search,
  ShieldCheck,
} from "lucide-react";

const officialLinks = [
  {
    title: "BSEB Official Website",
    description: "Official notices, circulars, model papers and board updates.",
    href: "https://biharboardonline.com/",
    icon: ShieldCheck,
    tone: "blue",
  },
  {
    title: "Class 10 — Dummy Admit Card",
    description: "Open the official Matric examination portal.",
    href: "https://exam.biharboardonline.org/",
    icon: FileBadge,
    tone: "violet",
  },
  {
    title: "Class 12 — Intermediate Portal",
    description: "Open the official Intermediate examination portal.",
    href: "https://intermediate.biharboardonline.com/",
    icon: GraduationCap,
    tone: "emerald",
  },
];

const quickLinks = [
  {
    title: "Admit Card",
    subtitle: "Class 10 & 12",
    href: "https://biharboardonline.com/",
    icon: FileBadge,
  },
  {
    title: "Dummy Admit Card",
    subtitle: "Check student details",
    href: "https://exam.biharboardonline.org/",
    icon: ClipboardList,
  },
  {
    title: "Model Papers",
    subtitle: "Matric & Intermediate",
    href: "https://biharboardonline.com/",
    icon: BookOpen,
  },
  {
    title: "Results",
    subtitle: "Official result updates",
    href: "https://biharboardonline.com/",
    icon: GraduationCap,
  },
];

const initialNotice = {
  id: "matric-dummy-2027-second",
  title: "Class 10 (Matric) — Second Dummy Admit Card 2027",
  description:
    "BSEB's notice provided a second dummy admit-card checking and correction window from 21 November to 26 November 2026. This announced window has ended. Contact your school for any unresolved discrepancy and check the official portal for newer instructions.",
  date: "21 Nov 2026",
  category: "Admit Card",
  status: "Correction window closed",
  href: "https://exam.biharboardonline.org/",
  source:
    "https://d1jc693cg4vn2g.cloudfront.net/matricexam2027/NEWS_PR_K2311_SECOND_DUMMY_ADMIT_CARD_OF_ANNUAL_SECONDARY_EXAMINATION_2027.pdf",
};

export default function BiharBoardInfo() {
  const [notices, setNotices] = useState([initialNotice]);
  const [loading, setLoading] = useState(true);
  const [apiMessage, setApiMessage] = useState("");
  const [query, setQuery] = useState("");

  async function loadUpdates(signal) {
    setLoading(true);
    setApiMessage("");

    try {
      const response = await fetch(apiUrl("/api/bihar-board/updates"), {
        signal,
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        throw new Error(`Updates API returned ${response.status}`);
      }

      const data = await response.json();
      if (Array.isArray(data) && data.length > 0) {
        setNotices(data);
        setApiMessage("Latest updates loaded from ExamSaathi's Bihar Board feed.");
      } else {
        setApiMessage(
          "The live feed is connected, but no newer notices were returned. Official links are available below."
        );
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        setApiMessage(
          "Live updates are not connected yet. You can still open the official BSEB portals below."
        );
      }
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    loadUpdates(controller.signal);
    return () => controller.abort();
  }, []);

  const filteredNotices = notices.filter((notice) =>
    `${notice.title} ${notice.description} ${notice.category}`
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-[#f6f8fc] text-slate-900">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Noto+Sans+Devanagari:wght@400;500;600;700;800&display=swap');
        .bseb-font { font-family: 'DM Sans', 'Noto Sans Devanagari', sans-serif; }
      `}</style>

      <div className="bseb-font">
        <section className="relative overflow-hidden bg-gradient-to-br from-[#102a56] via-[#174b83] to-[#087e8b] text-white">
          <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-cyan-300/10 blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-cyan-50">
              <Bell size={16} />
              Bihar Board Student Help Center
            </div>

            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-cyan-200">
                ExamSaathi • Bihar Board
              </p>
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
                Bihar Board ki har zaroori update, ek jagah.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-blue-100 sm:text-lg">
                Latest notices, admit card links, dummy admit card, model papers
                aur result information — official sources ke saath.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#latest-updates"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-[#123d69] shadow-lg shadow-slate-950/10 transition hover:-translate-y-0.5 hover:bg-cyan-50"
                >
                  Latest Updates <ArrowUpRight size={18} />
                </a>
                <a
                  href="https://biharboardonline.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 font-bold text-white transition hover:bg-white/20"
                >
                  Official BSEB Website <ExternalLink size={17} />
                </a>
              </div>
            </div>

            <div className="mt-12 grid gap-3 sm:grid-cols-3">
              {[
                ["Official links", "Board portals"],
                ["Matric + Inter", "Class 10 & 12"],
                ["Student focused", "Simple guidance"],
              ].map(([big, small]) => (
                <div
                  key={big}
                  className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm"
                >
                  <p className="text-lg font-extrabold">{big}</p>
                  <p className="mt-1 text-sm text-blue-100">{small}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-teal-700">
                Quick access
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Students ke liye important services
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-6 text-slate-500">
              Personal admit card aur result details ke liye official BSEB
              portal hi use karein. ExamSaathi par apna password ya OTP enter
              na karein.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {quickLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl hover:shadow-slate-200/70"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 transition group-hover:bg-teal-700 group-hover:text-white">
                    <Icon size={23} />
                  </div>
                  <h3 className="font-extrabold">{item.title}</h3>
                  <p className="mt-1 text-sm text-slate-500">{item.subtitle}</p>
                  <div className="mt-5 flex items-center gap-1 text-sm font-bold text-teal-700">
                    Open official portal <ArrowUpRight size={16} />
                  </div>
                </a>
              );
            })}
          </div>
        </section>

        <section
          id="latest-updates"
          className="mx-auto max-w-7xl px-5 pb-12 sm:px-8"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-teal-700">
                Board notifications
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Latest Bihar Board Updates
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Official notice links and clearly shown update status.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                const controller = new AbortController();
                loadUpdates(controller.signal);
              }}
              className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 shadow-sm transition hover:border-teal-300 hover:text-teal-700 sm:self-auto"
            >
              <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
              Refresh updates
            </button>
          </div>

          <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-blue-100 bg-blue-50/80 p-4 text-sm text-blue-900 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 font-bold">
              <CheckCircle2 size={18} />
              Source transparency
            </div>
            <p className="text-blue-800">
              {apiMessage || "Checking the ExamSaathi live update feed..."}
            </p>
          </div>

          <div className="mt-5 flex max-w-xl items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <Search size={18} className="shrink-0 text-slate-400" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search notice, admit card, result..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
            />
          </div>

          <div className="mt-5 grid gap-4">
            {loading && (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
                Loading updates...
              </div>
            )}

            {!loading && filteredNotices.length === 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                Is search ke liye koi notice nahi mila.
              </div>
            )}

            {filteredNotices.map((notice) => (
              <article
                key={notice.id || notice.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-teal-200 hover:shadow-md sm:p-6"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="max-w-3xl">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800">
                        {notice.category || "Notice"}
                      </span>
                      {notice.status && (
                        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">
                          {notice.status}
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-extrabold leading-snug">
                      {notice.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {notice.description}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays size={14} />
                        {notice.date || "Date not provided"}
                      </span>
                      {notice.source && (
                        <a
                          href={notice.source}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-teal-700 hover:underline"
                        >
                          Original notice <ExternalLink size={13} />
                        </a>
                      )}
                    </div>
                  </div>

                  {notice.href && (
                    <a
                      href={notice.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#123f70] px-4 py-3 text-sm font-bold text-white transition hover:bg-teal-700"
                    >
                      Open portal <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 pb-14 sm:px-8">
          <div className="mb-6">
            <p className="text-sm font-bold uppercase tracking-widest text-teal-700">
              Trusted destinations
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Official Bihar Board portals
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {officialLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                    <Icon size={23} />
                  </div>
                  <div>
                    <h3 className="font-extrabold">{item.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      {item.description}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-teal-700">
                      Visit website <ExternalLink size={14} />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </section>

        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-7 text-xs leading-6 text-slate-500 sm:px-8">
            <p className="font-bold text-slate-700">ExamSaathi • Bihar Board Information Center</p>
            <p>
              ExamSaathi is an independent student-help platform and is not
              affiliated with BSEB. Always verify dates, eligibility and
              instructions on the official Board website. Never share passwords,
              OTPs or private student details on ExamSaathi.
            </p>
          </div>
        </footer>
      </div>
    </main>
  );
}
