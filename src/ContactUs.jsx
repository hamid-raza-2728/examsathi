import { useState } from "react";
import { CheckCircle2, Mail, MessageSquare, Send } from "lucide-react";
import { apiRequest } from "./lib/api";

const contactEmail = import.meta.env.VITE_CONTACT_EMAIL?.trim() || "";

export default function ContactUs() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSuccessMessage("");
    setErrorMessage("");
    setSubmitting(true);

    try {
      await apiRequest("/api/contact", {
        method: "POST",
        body: JSON.stringify(form),
      });
      setSuccessMessage(
        "Dhanyavaad! Aapka message successfully save ho gaya hai. Hum jaldi aapse sampark karenge."
      );
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      setErrorMessage(
        error.message || "Message bhejne me problem aayi. Please thodi der baad try karein."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 text-slate-800">
      <section className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-600">
            Get in touch
          </p>
          <h1 className="text-3xl font-bold text-[#172554] sm:text-4xl">
            Contact Us
          </h1>
          <p className="mx-auto mt-3 max-w-xl leading-7 text-slate-600">
            Koi sawal, suggestion ya feedback hai? Niche form bharein — hum har
            student ki baat padhte hain.
          </p>
        </div>

        <div className="grid gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 md:grid-cols-[1fr_1.5fr]">
          <aside className="flex flex-col justify-between rounded-xl bg-[#f4f8ff] p-6">
            <div>
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
                <MessageSquare size={22} aria-hidden="true" />
              </div>
              <h2 className="mb-3 text-xl font-bold text-[#172554]">
                We’d love to hear from you
              </h2>
              <p className="text-sm leading-6 text-slate-600">
                Mock test questions, Hindi short notes PDFs, ya kisi naye
                subject/chapter ke suggestion ke liye humein message bhejein.
              </p>
            </div>

            <div className="mt-8 space-y-3 border-t border-blue-100 pt-5 text-sm text-slate-600">
              {contactEmail && (
                <p className="flex items-center gap-2 font-medium text-[#172554]">
                  <Mail size={16} className="text-blue-600" aria-hidden="true" />
                  <a href={`mailto:${contactEmail}`} className="hover:underline">
                    {contactEmail}
                  </a>
                </p>
              )}
              <p className="text-xs text-slate-500">
                ExamSaathi · Built for Bihar Board Class 10 &amp; 12 Students
              </p>
            </div>
          </aside>

          <form onSubmit={handleSubmit} className="space-y-4">
            {successMessage && (
              <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-600" />
                <span>{successMessage}</span>
              </div>
            )}

            {errorMessage && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {errorMessage}
              </div>
            )}

            <div>
              <label htmlFor="name" className="mb-1 block text-sm font-medium text-slate-700">
                Your name *
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700">
                Email address *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="subject" className="mb-1 block text-sm font-medium text-slate-700">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                placeholder="How can we help?"
              />
            </div>

            <div>
              <label htmlFor="message" className="mb-1 block text-sm font-medium text-slate-700">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                placeholder="Write your message..."
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
            >
              <Send size={16} aria-hidden="true" />
              {submitting ? "Sending..." : "Send message"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
