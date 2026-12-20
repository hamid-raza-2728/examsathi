import React from "react";

export default function About() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 text-slate-800">
      <section className="mx-auto max-w-4xl rounded-2xl bg-white p-8 shadow-sm sm:p-12">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">
          About Me
        </p>

        <h1 className="mb-6 text-3xl font-bold sm:text-4xl">
          Hi, I’m Hamid Raza.
        </h1>

        <p className="mb-4 leading-7 text-slate-600">
          I’m a B.Tech student at Jamia Millia Islamia with an interest in
          software development and technology. I enjoy learning how things work
          and building useful projects that solve real problems.
        </p>

        <p className="mb-8 leading-7 text-slate-600">
          I’m currently improving my skills in programming, data structures and
          algorithms, frontend development, and Java backend development. I also
          want to build simple and helpful learning resources for students.
        </p>

        <h2 className="mb-4 text-xl font-semibold">What I’m learning</h2>
        <div className="flex flex-wrap gap-2">
          {["Java", "Data Structures & Algorithms", "React", "JavaScript", "SQL", "Spring Boot"].map(
            (skill) => (
              <span
                key={skill}
                className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700"
              >
                {skill}
              </span>
            )
          )}
        </div>
      </section>
    </main>
  );
}
