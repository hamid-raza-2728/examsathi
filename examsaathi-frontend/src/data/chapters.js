import class10Points from "./class10/importantPoints.json";
import class12Points from "./class12/importantPoints.json";
import class10Bank from "../pages/MockTest/data/mockQuestions";
import class12Bank from "../pages/MockTest12/data/Mock12Questions";

const POINTS = { "10": class10Points, "12": class12Points };

const CLASS10_BANK_KEYS = {
  mathematics: "Mathematics",
  science: "Science",
  "social-science": "Social Science",
  english: "English",
  hindi: "Hindi",
  sanskrit: "Sanskrit",
  urdu: "Urdu",
};

// Chapter ke liye extra English/Hindi shabd — in shabdon wale prashn pehle chune jate hain.
const EXTRA_KEYWORDS = {
  "10:mathematics:2": ["sin", "cos", "tan", "त्रिकोण", "ऊँचाई", "कोण"],
  "10:science:0": ["अम्ल", "क्षार", "pH", "अभिक्रिया", "धातु", "acid", "base", "reaction"],
  "10:science:2": ["दर्पण", "लेंस", "प्रकाश", "mirror", "lens", "refraction", "परावर्तन"],
  "10:science:3": ["ओम", "प्रतिरोध", "धारा", "वोल्ट", "ohm", "current", "resistance", "चुंबक"],
  "12:physics:3": ["फ्रिंज", "अपवर्तन", "प्रिज़्म", "lens", "दर्पण", "interference"],
  "12:chemistry:3": ["एल्डोल", "कैनिज़ारो", "अभिक्रिया", "reaction", "benzene", "बेंज़ीन"],
};

export function getSubjectInfo(classNumber, subjectSlug) {
  return POINTS[String(classNumber)]?.[subjectSlug] || null;
}

export function getChapters(classNumber, subjectSlug) {
  const info = getSubjectInfo(classNumber, subjectSlug);
  if (!info) return [];
  return info.topics.map((topic, index) => ({
    index,
    heading: topic.heading,
    points: topic.points || [],
    pointsCount: topic.points.length,
  }));
}

export function getChapterNoteDetail(classNumber, subjectSlug, chapterIndex, qaCount = 8) {
  const chapters = getChapters(classNumber, subjectSlug);
  const idx = Number(chapterIndex);
  const chapter = chapters[idx] || chapters[0] || null;
  if (!chapter) return null;

  const quickQuestions = selectChapterQuestions(classNumber, subjectSlug, chapter, qaCount);
  return {
    chapter,
    quickQuestions,
  };
}

export function getBankQuestions(classNumber, subjectSlug) {
  if (String(classNumber) === "10") {
    const key = CLASS10_BANK_KEYS[subjectSlug];
    return key ? class10Bank[key] || [] : [];
  }
  // Class 12: jis stream me is subject ke prashn hain, wahi bank lo.
  for (const stream of Object.values(class12Bank)) {
    const questions = stream?.[subjectSlug];
    if (Array.isArray(questions) && questions.length) return questions;
  }
  return [];
}

function normalize(question) {
  return {
    id: question.id,
    questionEn: question.questionEn || question.questionHi || "",
    questionHi: question.questionHi || question.questionEn || "",
    optionsEn: question.optionsEn || question.optionsHi || [],
    optionsHi: question.optionsHi || question.optionsEn || [],
    correctAnswer: question.correctAnswer,
    explanationEn: question.explanationEn || question.explanationHi || "",
    explanationHi: question.explanationHi || question.explanationEn || "",
  };
}

function seedFrom(text) {
  let hash = 7;
  for (let i = 0; i < text.length; i += 1) {
    hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
  }
  return hash || 1;
}

function seededShuffle(items, seedText) {
  const list = [...items];
  let state = seedFrom(seedText);
  for (let i = list.length - 1; i > 0; i -= 1) {
    state = (state * 1664525 + 1013904223) >>> 0;
    const j = state % (i + 1);
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

function chapterKeywords(classNumber, subjectSlug, chapter) {
  const fromHeading = chapter.heading
    .replace(/[():,।·/\\-]/g, " ")
    .split(/\s+/)
    .map((word) => word.trim().toLowerCase())
    .filter((word) => word.length >= 3);
  const extra =
    EXTRA_KEYWORDS[`${classNumber}:${subjectSlug}:${chapter.index}`] || [];
  return [...new Set([...fromHeading, ...extra.map((w) => w.toLowerCase())])];
}

/**
 * Chapter ke liye 30 prashn: pehle chapter ke shabd wale prashn,
 * phir bache hue subject ke prashn milakar kul 30.
 */
export function selectChapterQuestions(classNumber, subjectSlug, chapter, count = 30) {
  const bank = getBankQuestions(classNumber, subjectSlug).map(normalize);
  if (!bank.length) return [];

  const keywords = chapterKeywords(classNumber, subjectSlug, chapter);
  const matches = (text, word) => {
    // Chhote English shabd (sin, cos, tan) pure shabd ke roop me hi khojo,
    // warna 'tangent'/'distance' jaise shabdon me galat match ho jata hai.
    if (/^[a-z]{1,4}$/.test(word)) {
      return new RegExp(`\\b${word}\\b`).test(text);
    }
    return text.includes(word);
  };
  const scored = bank.map((question) => {
    const text =
      `${question.questionEn} ${question.questionHi} ${question.optionsEn.join(" ")}`.toLowerCase();
    const hits = keywords.filter((word) => matches(text, word)).length;
    return { question, hits };
  });

  const matched = seededShuffle(
    scored.filter((item) => item.hits > 0).map((item) => item.question),
    `${classNumber}-${subjectSlug}-${chapter.index}-matched`,
  );
  const rest = seededShuffle(
    scored.filter((item) => item.hits === 0).map((item) => item.question),
    `${classNumber}-${subjectSlug}-${chapter.index}-rest`,
  );

  return [...matched, ...rest].slice(0, count);
}
