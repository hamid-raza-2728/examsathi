import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import class10 from "../src/pages/MockTest/data/mockQuestions.js";
import class12 from "../src/pages/MockTest12/data/Mock12Questions.js";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outputPath = resolve(
  projectRoot,
  "examsaathi-backenddemo/src/main/resources/question-bank.json",
);

const slugify = (value) =>
  value
    .toLowerCase()
    .trim()
    .replaceAll("&", "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const toBank = ({ classNumber, stream = null, subject, questions }) => ({
  code: `class${classNumber}-${stream ? `${stream}-` : ""}${slugify(subject)}`,
  name: `Class ${classNumber} ${stream ? `${stream} ` : ""}${subject}`,
  classNumber: String(classNumber),
  stream,
  subject,
  questions: questions.map((question) => ({
    questionEn: question.questionEn || question.questionHi || "",
    questionHi: question.questionHi || question.questionEn || "",
    explanationEn: question.explanationEn || "",
    explanationHi: question.explanationHi || question.explanationEn || "",
    options: (question.optionsEn || question.optionsHi || []).map((optionEn, index) => ({
      optionEn,
      optionHi: question.optionsHi?.[index] || optionEn,
      optionOrder: index + 1,
      correctAnswer: index === question.correctAnswer,
    })),
  })),
});

const banks = [];

for (const [subject, questions] of Object.entries(class10)) {
  if (questions.length) banks.push(toBank({ classNumber: 10, subject, questions }));
}

for (const [stream, subjects] of Object.entries(class12)) {
  for (const [subject, questions] of Object.entries(subjects)) {
    if (questions.length) {
      banks.push(toBank({ classNumber: 12, stream, subject, questions }));
    }
  }
}

await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, `${JSON.stringify(banks, null, 2)}\n`);
console.log(`Exported ${banks.length} question banks to ${outputPath}`);
