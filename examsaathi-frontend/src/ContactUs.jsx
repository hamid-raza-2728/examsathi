import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Clock,
  GraduationCap,
  Mail,
  MessageSquare,
  Phone,
  Send,
  ShieldCheck,
  Users,
} from "lucide-react";
import { apiRequest } from "./lib/api";
import { useAuth } from "./context/AuthContext";

const contactEmail = import.meta.env.VITE_CONTACT_EMAIL?.trim() || "";

const INQUIRY_MODES = [
  {
    id: "STUDENT",
    label: "Student",
    shortDesc: "Doubts, notes request, mock test feedback",
    icon: GraduationCap,
    iconBox: "bg-blue-50 text-blue-700",
    activeCard: "border-blue-600 bg-blue-50/70 ring-2 ring-blue-100",
    sidebarTitle: "Students ke liye seedha support",
    sidebarDesc:
      "Class 10 ya Class 12 ke notes, chapter tests, mock test error report ya kisi naye topic ke suggestion ke liye humein likhein.",
    sidebarPoints: [
      "Mock test ya chapter test me kisi question ki galti report karein",
      "Kisi specific chapter ke short notes ya PYQ request karein",
      "Login, profile ya test result se judi technical help lein",
    ],
    quickSubjects: [
      "Chapter Short Notes Request",
      "Mock Test Question Correction",
      "Account / Login Help",
      "Website Feedback",
    ],
    messagePlaceholder:
      "Apna class (10th/12th), subject aur sawal ya suggestion detail me likhein...",
    submitLabel: "Send Student Message",
    successText:
      "Dhanyavaad! Aapka message humein mil gaya hai. Hum jaldi aapse sampark karenge.",
  },
  {
    id: "TEACHER",
    label: "Teacher / Educator",
    shortDesc: "Notes, video lectures & content collaboration",
    icon: BookOpen,
    iconBox: "bg-emerald-50 text-emerald-700",
    activeCard: "border-emerald-600 bg-emerald-50/70 ring-2 ring-emerald-100",
    sidebarTitle: "Teachers ke saath milkar students ki madad",
    sidebarDesc:
      "Agar aap Bihar Board Class 10 ya 12 padhate hain aur apne handwritten notes, important questions ya video lectures students tak pahunchana chahte hain, toh humse judein.",
    sidebarPoints: [
      "Apne subject-wise notes, VVI questions aur video lectures share karein",
      "Bihar ke hazaaron students tak apna teaching material pahunchayein",
      "Guest educator ya content contributor ke roop me collaborate karein",
    ],
    quickSubjects: [
      "Share Subject Notes / VVI Questions",
      "Video Lecture Collaboration",
      "Mock Test Question Contribution",
      "General Teacher Enquiry",
    ],
    messagePlaceholder:
      "Batayein aap kaunse subject/class padhate hain aur ExamSaathi par kis tarah judna ya content share karna chahte hain...",
    submitLabel: "Send Teacher Enquiry",
    successText:
      "Dhanyavaad Sir/Ma'am! Aapki teacher enquiry save ho gayi hai. Humari team 24–48 ghante me aapse sampark karegi.",
  },
  {
    id: "COACHING",
    label: "Coaching / Institute",
    shortDesc: "Get website access for your coaching & students",
    icon: Building2,
    iconBox: "bg-indigo-50 text-indigo-700",
    activeCard: "border-indigo-600 bg-indigo-50/70 ring-2 ring-indigo-100",
    sidebarTitle: "Apne Coaching ko Digital Banayein",
    sidebarDesc:
      "ExamSaathi Institute Partner access lekar aap apne coaching ke PDF notes, video links aur tests sirf apne students ko ek dedicated space me de sakte hain.",
    sidebarPoints: [
      "Apne coaching ke liye alag batches aur unique student Join Code",
      "Apne PDF notes, chapter tests aur video links upload karke share karein",
      "Students ko ExamSaathi ke public resources + aapke private resources ek jagah",
    ],
    quickSubjects: [
      "Request Coaching Portal Access",
      "Demo / Pricing Details",
      "Upload Coaching Notes & Tests",
      "Multi-Batch Institute Partnership",
    ],
    messagePlaceholder:
      "Apne coaching ke baare me batayein — aap kin classes ke liye digital notes, tests ya student portal access chahte hain...",
    submitLabel: "Request Coaching Access",
    successText:
      "Dhanyavaad! Aapki Coaching / Institute Access Request record ho gayi hai. Humari team jald hi aapse call/WhatsApp ya email par sampark karegi.",
  },
];

const STUDENT_COUNT_OPTIONS = [
  "Under 50 students",
  "50 – 150 students",
  "150 – 500 students",
  "500+ students",
];

const FAQS = [
  {
    q: "Coaching institute ko website access kaise milega?",
    a: "Upar 'Coaching / Institute' tab select karke apna institute naam, city aur phone number submit karein. Verification ke baad humari team aapko access details degi.",
  },
  {
    q: "Kya school ya private teachers bhi connect kar sakte hain?",
    a: "Haan! 'Teacher / Educator' option se koi bhi Bihar Board teacher apne notes, VVI questions ya video lectures ke liye humse contact kar sakta hai.",
  },
  {
    q: "Reply kitne time me milta hai?",
    a: "Usually 24 se 48 ghante ke andar hum email ya WhatsApp/call ke through respond karte hain.",
  },
];

function createEmptyForm(user) {
  return {
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    organizationName: "",
    cityDistrict: "",
    classesSubjects: "",
    approxStudents: "",
    subject: "",
    message: "",
  };
}

export default function ContactUs() {
  const { user } = useAuth();
  const [inquiryType, setInquiryType] = useState("STUDENT");
  const [form, setForm] = useState(() => createEmptyForm(user));
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const activeMode =
    INQUIRY_MODES.find((mode) => mode.id === inquiryType) || INQUIRY_MODES[0];
  const ActiveIcon = activeMode.icon;

  const isTeacher = inquiryType === "TEACHER";
  const isCoaching = inquiryType === "COACHING";
  const requiresPhone = isTeacher || isCoaching;

  const handleModeSwitch = (nextType) => {
    setInquiryType(nextType);
    setSuccessMessage("");
    setErrorMessage("");
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSuccessMessage("");
    setErrorMessage("");

    if (requiresPhone && !form.phone.trim()) {
      setErrorMessage("Please apna Phone / WhatsApp number enter karein.");
      return;
    }

    if (isCoaching && !form.organizationName.trim()) {
      setErrorMessage("Please apne Coaching / Institute ka naam enter karein.");
      return;
    }

    setSubmitting(true);

    try {
      await apiRequest("/api/contact", {
        method: "POST",
        body: JSON.stringify({
          inquiryType,
          name: form.name,
          email: form.email,
          phone: form.phone,
          organizationName: isTeacher || isCoaching ? form.organizationName : "",
          cityDistrict: isTeacher || isCoaching ? form.cityDistrict : "",
          classesSubjects: isTeacher || isCoaching ? form.classesSubjects : "",
          approxStudents: isCoaching ? form.approxStudents : "",
          subject: form.subject,
          message: form.message,
        }),
      });

      setSuccessMessage(activeMode.successText);
      setForm(createEmptyForm(user));
    } catch (error) {
      setErrorMessage(
        error.message ||
          "Message bhejne me problem aayi. Please thodi der baad dobara try karein."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-slate-800">
      {/* Hero Banner */}
      <section className="bg-gradient-to-br from-[#172554] via-blue-900 to-blue-700 px-4 py-10 text-white sm:px-8 sm:py-12 md:py-14">
        <div className="mx-auto max-w-5xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-blue-100">
            <MessageSquare size={14} aria-hidden="true" />
            Contact &amp; Partnerships
          </span>

          <h1 className="mx-auto mt-5 max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl">
            Students, Teachers &amp; Coaching Partners — Humse Sampark Karein
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
            Padhai se juda koi sawal ho, aap ek teacher hain jo notes/videos
            share karna chahte hain, ya coaching chalate hain aur ExamSaathi
            portal access chahte hain — neeche apni category select karein.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-10">
        {/* Step 1: Role / Category Selector */}
        <div className="mb-8">
          <p className="mb-3 text-center text-xs font-semibold uppercase tracking-widest text-blue-600">
            Step 1 · Aap Kaun Hain?
          </p>

          <div
            className="grid gap-3.5 sm:grid-cols-3"
            role="tablist"
            aria-label="Contact category"
          >
            {INQUIRY_MODES.map((mode) => {
              const Icon = mode.icon;
              const isSelected = mode.id === inquiryType;

              return (
                <button
                  key={mode.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleModeSwitch(mode.id)}
                  className={`flex items-start gap-3.5 rounded-2xl border p-4 text-left transition cursor-pointer ${
                    isSelected
                      ? mode.activeCard
                      : "border-slate-200 bg-white hover:border-blue-300 hover:shadow-sm"
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${mode.iconBox}`}
                  >
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-bold text-[#172554]">{mode.label}</h2>
                    <p className="mt-0.5 text-xs leading-5 text-slate-600">
                      {mode.shortDesc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Split Layout */}
        <div className="grid gap-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-[1fr_1.55fr]">
          {/* Left Context Panel */}
          <aside className="flex flex-col justify-between rounded-2xl border border-blue-100 bg-[#F4F8FF] p-6">
            <div>
              <div
                className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${activeMode.iconBox}`}
              >
                <ActiveIcon size={24} aria-hidden="true" />
              </div>

              <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                {activeMode.label} Support
              </span>

              <h2 className="mt-1.5 text-xl font-bold text-[#172554]">
                {activeMode.sidebarTitle}
              </h2>

              <p className="mt-2.5 text-sm leading-6 text-slate-600">
                {activeMode.sidebarDesc}
              </p>

              <ul className="mt-5 space-y-3 border-t border-blue-100 pt-5">
                {activeMode.sidebarPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-6 text-slate-700"
                  >
                    <CheckCircle2
                      size={16}
                      className="mt-1 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 space-y-3 border-t border-blue-100 pt-5 text-sm text-slate-600">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                <Clock size={15} className="text-blue-600" aria-hidden="true" />
                <span>Response time: Usually 24 – 48 hours</span>
              </div>

              <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                <ShieldCheck
                  size={15}
                  className="text-emerald-600"
                  aria-hidden="true"
                />
                <span>Aapki details safe aur private rakhi jaati hain</span>
              </div>

              {contactEmail && (
                <p className="flex items-center gap-2 pt-1 text-sm font-semibold text-[#172554]">
                  <Mail size={16} className="text-blue-600" aria-hidden="true" />
                  <a href={`mailto:${contactEmail}`} className="hover:underline">
                    {contactEmail}
                  </a>
                </p>
              )}

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/guide"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
                >
                  Study Guide <ArrowRight size={13} aria-hidden="true" />
                </Link>
                <Link
                  to="/bihar-board-info"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
                >
                  Bihar Board Info <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>

          {/* Right Form Panel */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-[#172554]">
                {activeMode.label} Contact Form
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                * marked fields zaroori hain.
              </p>
            </div>

            {successMessage && (
              <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                <CheckCircle2
                  size={18}
                  className="mt-0.5 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
                <span>{successMessage}</span>
              </div>
            )}

            {errorMessage && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {errorMessage}
              </div>
            )}

            {/* Name + Email */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-1 block text-sm font-medium text-slate-700"
                >
                  {isCoaching ? "Owner / Contact Person Name *" : "Your Full Name *"}
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  placeholder={isTeacher ? "e.g., Prof. Rajesh Kumar" : "Enter your full name"}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1 block text-sm font-medium text-slate-700"
                >
                  Email Address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            {/* Phone + City (shown for all, phone required for Teacher/Coaching) */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="phone"
                  className="mb-1 flex items-center gap-1.5 text-sm font-medium text-slate-700"
                >
                  <Phone size={14} className="text-slate-400" aria-hidden="true" />
                  Phone / WhatsApp {requiresPhone ? "*" : "(Optional)"}
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  required={requiresPhone}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  placeholder="e.g., 9876543210"
                />
              </div>

              {(isTeacher || isCoaching) && (
                <div>
                  <label
                    htmlFor="cityDistrict"
                    className="mb-1 block text-sm font-medium text-slate-700"
                  >
                    City / District {isCoaching ? "*" : "(Optional)"}
                  </label>
                  <input
                    id="cityDistrict"
                    name="cityDistrict"
                    type="text"
                    value={form.cityDistrict}
                    onChange={handleChange}
                    required={isCoaching}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    placeholder="e.g., Patna, Gaya, Muzaffarpur"
                  />
                </div>
              )}
            </div>

            {/* Teacher / Coaching Specific Fields */}
            {(isTeacher || isCoaching) && (
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="organizationName"
                    className="mb-1 block text-sm font-medium text-slate-700"
                  >
                    {isCoaching
                      ? "Coaching / Institute Name *"
                      : "School / Tuition Name (Optional)"}
                  </label>
                  <input
                    id="organizationName"
                    name="organizationName"
                    type="text"
                    value={form.organizationName}
                    onChange={handleChange}
                    required={isCoaching}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    placeholder={
                      isCoaching
                        ? "e.g., Bright Future Coaching"
                        : "e.g., High School / Self Tuition"
                    }
                  />
                </div>

                <div>
                  <label
                    htmlFor="classesSubjects"
                    className="mb-1 block text-sm font-medium text-slate-700"
                  >
                    {isCoaching
                      ? "Classes & Streams Offered"
                      : "Classes & Subjects You Teach"}
                  </label>
                  <input
                    id="classesSubjects"
                    name="classesSubjects"
                    type="text"
                    value={form.classesSubjects}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    placeholder={
                      isCoaching
                        ? "e.g., Class 10, Class 12 Science & Arts"
                        : "e.g., Class 10 Maths, Class 12 Physics"
                    }
                  />
                </div>
              </div>
            )}

            {/* Coaching Approx Students */}
            {isCoaching && (
              <div>
                <label
                  htmlFor="approxStudents"
                  className="mb-1 flex items-center gap-1.5 text-sm font-medium text-slate-700"
                >
                  <Users size={14} className="text-slate-400" aria-hidden="true" />
                  Approximate Number of Students
                </label>
                <select
                  id="approxStudents"
                  name="approxStudents"
                  value={form.approxStudents}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="">Select student range (optional)</option>
                  {STUDENT_COUNT_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Subject + Quick Suggestions */}
            <div>
              <label
                htmlFor="subject"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                placeholder="Write a short subject or choose a quick option below"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {activeMode.quickSubjects.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() =>
                      setForm((current) => ({ ...current, subject: chip }))
                    }
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 cursor-pointer"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="message"
                className="mb-1 block text-sm font-medium text-slate-700"
              >
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={4}
                className="w-full resize-y rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                placeholder={activeMode.messagePlaceholder}
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60 sm:w-auto cursor-pointer"
            >
              <Send size={16} aria-hidden="true" />
              {submitting ? "Sending..." : activeMode.submitLabel}
            </button>
          </form>
        </div>

        {/* Helpful FAQs */}
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {FAQS.map((item) => (
            <div
              key={item.q}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <h3 className="text-sm font-bold text-[#172554]">{item.q}</h3>
              <p className="mt-2 text-xs leading-6 text-slate-600">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
