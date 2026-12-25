import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "google-chrome",
  "chromium",
  "chromium-browser",
].filter(Boolean);

function findChrome() {
  for (const candidate of CHROME_CANDIDATES) {
    const isPath = candidate.includes("/") || candidate.includes("\\");
    if (isPath && existsSync(candidate)) return candidate;
    if (!isPath) {
      try {
        const lookupCmd = process.platform === "win32" ? "where" : "which";
        execFileSync(lookupCmd, [candidate], { stdio: "pipe" });
        return candidate;
      } catch {
        // next candidate
      }
    }
  }
  throw new Error("Chrome/Chromium/Edge not found. Set CHROME_PATH to your browser binary.");
}

const escapeHtml = (text) =>
  String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

function subjectHtml({ classNumber, subject, subjectHi, intro, topics }) {
  const topicsHtml = topics
    .map(
      (topic, topicIndex) => `
      <section class="topic">
        <h2><span class="num">${topicIndex + 1}</span>${escapeHtml(topic.heading)}</h2>
        <ul>
          ${topic.points.map((point) => `<li>${escapeHtml(point)}</li>`).join("\n          ")}
        </ul>
      </section>`,
    )
    .join("\n");

  return `<!doctype html>
<html lang="hi">
<head>
<meta charset="UTF-8" />
<title>${escapeHtml(subject)} (${escapeHtml(subjectHi)}) — Short Notes | ExamSaathi</title>
<style>
  @page { size: A4; margin: 14mm 13mm 16mm; }
  * { box-sizing: border-box; }
  body { font-family: "Nirmala UI", "Noto Sans Devanagari", "Mangal", "Segoe UI", sans-serif; color: #1e293b; margin: 0; font-size: 11pt; line-height: 1.6; }
  header { background: #172554; color: #fff; border-radius: 10px; padding: 18px 20px; margin-bottom: 16px; }
  header .brand { font-size: 9pt; letter-spacing: .12em; color: #93c5fd; font-weight: 700; }
  header h1 { margin: 6px 0 2px; font-size: 20pt; line-height: 1.3; }
  header .sub { color: #dbeafe; font-size: 10.5pt; }
  header .intro { margin-top: 10px; color: #e2e8f0; font-size: 10pt; }
  .topic { border: 1px solid #dbe3ef; border-radius: 10px; padding: 12px 16px 8px; margin-bottom: 12px; page-break-inside: avoid; background: #fff; }
  .topic h2 { margin: 0 0 8px; font-size: 12.5pt; color: #172554; display: flex; align-items: center; gap: 8px; }
  .topic h2 .num { background: #2563eb; color: #fff; font-size: 10pt; width: 22px; height: 22px; border-radius: 6px; display: inline-flex; align-items: center; justify-content: center; flex: none; }
  ul { margin: 0; padding-left: 18px; }
  li { margin-bottom: 6px; }
  footer { margin-top: 14px; font-size: 8.5pt; color: #64748b; border-top: 1px solid #e2e8f0; padding-top: 8px; }
</style>
</head>
<body>
  <header>
    <div class="brand">EXAMSAATHI · CLASS ${classNumber} · BIHAR BOARD</div>
    <h1>${escapeHtml(subject)} · ${escapeHtml(subjectHi)}</h1>
    <div class="sub">शॉर्ट नोट्स एवं महत्वपूर्ण बिंदु — परीक्षा से पहले का रिविज़न</div>
    <p class="intro">${escapeHtml(intro)}</p>
  </header>
  ${topicsHtml}
  <footer>ExamSaathi · ये हिंदी शॉर्ट नोट्स पाठ्यपुस्तक के साथ रिविज़न के लिए हैं, पूरा पाठ्यक्रम इनसे अलग से भी तैयार करें।</footer>
</body>
</html>`;
}

const chrome = findChrome();
const workDir = resolve(tmpdir(), `examsaathi-notes-${Date.now()}`);
await mkdir(workDir, { recursive: true });

let generated = 0;
for (const classNumber of ["10", "12"]) {
  const dataPath = resolve(projectRoot, `src/data/class${classNumber}/importantPoints.json`);
  const data = JSON.parse(readFileSync(dataPath, "utf8"));
  const outDir = resolve(projectRoot, `public/pdfs/notes/class${classNumber}`);
  await mkdir(outDir, { recursive: true });

  for (const [slug, entry] of Object.entries(data)) {
    const html = subjectHtml({ classNumber, ...entry });
    const htmlPath = resolve(workDir, `class${classNumber}-${slug}.html`);
    const pdfPath = resolve(outDir, `${slug}.pdf`);
    await writeFile(htmlPath, html, "utf8");
    execFileSync(
      chrome,
      [
        "--headless=new",
        "--disable-gpu",
        "--no-sandbox",
        `--print-to-pdf=${pdfPath}`,
        "--print-to-pdf-no-header",
        "--no-pdf-header-footer",
        pathToFileURL(htmlPath).href,
      ],
      { stdio: "pipe" },
    );
    generated += 1;
    console.log(`Created ${pdfPath}`);
  }
}

console.log(`Done: ${generated} Hindi short-notes PDFs`);
