
import {
  BookOpenCheck,
  Target,
  CalendarCheck,
  GraduationCap,
} from "lucide-react";

const features = [
  {
    icon: BookOpenCheck,
    title: "Board-Focused Resources",
    description:
      "Find study materials and useful resources designed around your board syllabus.",
  },
  {
    icon: Target,
    title: "Practice with Purpose",
    description:
      "Prepare with previous year papers, model papers and mock tests.",
  },
  {
    icon: CalendarCheck,
    title: "Organized Study Planning",
    description:
      "Stay consistent with a simple checklist and keep track of your daily preparation.",
  },
];

function WhyExamSaathi() {
  return (
    <section className="border-t border-slate-200/70 bg-slate-50 px-4 py-10 sm:px-8 sm:py-14 md:py-16 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-3.5 py-1.5 text-xs font-semibold text-blue-700 sm:px-4 sm:py-2 sm:text-sm">
            <GraduationCap size={16} />
            Why ExamSaathi?
          </span>

          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#172554] sm:mt-4 sm:text-4xl">
            Everything to make your
            <span className="text-blue-600"> preparation easier.</span>
          </h2>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:mt-3 sm:text-base">
            A simple place to find learning resources, practice for exams
            and organize your preparation.
          </p>
        </div>

        <div className="grid gap-4 sm:gap-6 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-100/60 sm:p-7"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700 sm:h-14 sm:w-14 sm:rounded-2xl">
                  <Icon size={24} />
                </div>

                <h3 className="mt-4 text-lg font-bold text-[#172554] sm:mt-5 sm:text-xl">
                  {feature.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyExamSaathi;
