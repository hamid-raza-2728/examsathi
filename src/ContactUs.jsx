import React, { useState } from "react";

export default function ContactUs() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // Replace this address with your website's official contact email.
    const recipient = "your-email@example.com";
    const mailto = `mailto:${recipient}?subject=${encodeURIComponent(
      form.subject || "Website enquiry"
    )}&body=${encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    )}`;

    window.location.href = mailto;
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 text-slate-800">
      <section className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-600">
            Get in touch
          </p>
          <h1 className="text-3xl font-bold sm:text-4xl">Contact Us</h1>
          <p className="mx-auto mt-3 max-w-xl leading-7 text-slate-600">
            Have a question, suggestion, or feedback? Send us a message.
          </p>
        </div>

        <div className="grid gap-8 rounded-2xl bg-white p-6 shadow-sm sm:p-10 md:grid-cols-[1fr_1.5fr]">
          <aside>
            <h2 className="mb-3 text-xl font-semibold">We’d love to hear from you</h2>
            <p className="leading-7 text-slate-600">
              Use the form to share your query or feedback. We’ll be happy to
              hear your thoughts.
            </p>
            <p className="mt-6 text-sm text-slate-500">
              Email: your-email@example.com
            </p>
          </aside>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="mb-1 block text-sm font-medium">
                Your name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-medium">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="subject" className="mb-1 block text-sm font-medium">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                placeholder="How can we help?"
              />
            </div>

            <div>
              <label htmlFor="message" className="mb-1 block text-sm font-medium">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                placeholder="Write your message..."
              />
            </div>

            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Send message
            </button>
            <p className="text-xs text-slate-500">
              The button opens your email app. Replace the sample email address
              in this file with your official contact email.
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}
