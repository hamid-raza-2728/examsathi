import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000;

let cachedBank = null;
let dbPool = null;
let dbInitPromise = null;

function loadQuestionBank() {
  if (cachedBank) return cachedBank;

  const candidates = [
    path.join(
      process.cwd(),
      "examsaathi-backenddemo",
      "src",
      "main",
      "resources",
      "question-bank.json",
    ),
    fileURLToPath(
      new URL(
        "../examsaathi-backenddemo/src/main/resources/question-bank.json",
        import.meta.url,
      ),
    ),
  ];

  const filePath = candidates.find((candidate) => fs.existsSync(candidate));
  if (!filePath) {
    throw new Error("Question bank file not found on server.");
  }

  const rawBanks = JSON.parse(fs.readFileSync(filePath, "utf8"));
  const subjects = [];
  const subjectsById = new Map();
  const subjectsByCode = new Map();
  const questionsBySubjectId = new Map();
  const questionsById = new Map();

  rawBanks.forEach((bank, bankIndex) => {
    const subjectId = bankIndex + 1;
    const subject = {
      id: subjectId,
      code: bank.code,
      name: bank.name,
      classNumber: bank.classNumber ?? null,
      stream: bank.stream ?? null,
    };

    subjects.push(subject);
    subjectsById.set(subjectId, subject);
    if (bank.code) {
      subjectsByCode.set(bank.code.toLowerCase(), subject);
    }

    const questions = (bank.questions || []).map((q, qIndex) => {
      const questionId = subjectId * 10000 + (qIndex + 1);
      const options = (q.options || [])
        .map((opt, optIndex) => {
          const optionOrder = opt.optionOrder ?? optIndex + 1;
          return {
            id: questionId * 10 + optionOrder,
            optionEn: opt.optionEn,
            optionHi: opt.optionHi,
            optionOrder,
            correctAnswer: Boolean(opt.correctAnswer),
          };
        })
        .sort((a, b) => a.optionOrder - b.optionOrder);

      const record = {
        id: questionId,
        subjectId,
        questionEn: q.questionEn,
        questionHi: q.questionHi,
        explanationEn: q.explanationEn ?? null,
        explanationHi: q.explanationHi ?? null,
        options,
      };
      questionsById.set(questionId, record);
      return record;
    });

    questionsBySubjectId.set(subjectId, questions);
  });

  cachedBank = {
    subjects,
    subjectsById,
    subjectsByCode,
    questionsBySubjectId,
    questionsById,
  };
  return cachedBank;
}

function getDatabaseConnectionString() {
  const value =
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.NEON_DATABASE_URL ||
    "";
  return value.trim();
}

async function getDb() {
  const connectionString = getDatabaseConnectionString();
  if (!connectionString) return null;

  if (!dbPool) {
    const pgModule = await import("pg");
    const Pool = pgModule.Pool || pgModule.default?.Pool;
    const isLocal =
      connectionString.includes("localhost") ||
      connectionString.includes("127.0.0.1");

    dbPool = new Pool({
      connectionString,
      max: 3,
      idleTimeoutMillis: 20000,
      connectionTimeoutMillis: 10000,
      ssl: isLocal ? false : { rejectUnauthorized: false },
    });
  }

  if (!dbInitPromise) {
    dbInitPromise = (async () => {
      await dbPool.query(`
        CREATE TABLE IF NOT EXISTS app_users (
          id BIGSERIAL PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          email VARCHAR(255) NOT NULL UNIQUE,
          password_hash VARCHAR(255) NOT NULL,
          student_class VARCHAR(64),
          board VARCHAR(120),
          phone VARCHAR(32),
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          last_login_at TIMESTAMPTZ
        );
      `);
      await dbPool.query(`
        CREATE TABLE IF NOT EXISTS user_sessions (
          id BIGSERIAL PRIMARY KEY,
          token VARCHAR(128) NOT NULL UNIQUE,
          user_id BIGINT NOT NULL REFERENCES app_users(id) ON DELETE CASCADE,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          expires_at TIMESTAMPTZ NOT NULL
        );
      `);
      await dbPool.query(`
        CREATE TABLE IF NOT EXISTS saved_test_attempts (
          id BIGSERIAL PRIMARY KEY,
          user_id BIGINT REFERENCES app_users(id) ON DELETE SET NULL,
          subject_code VARCHAR(120),
          subject_name VARCHAR(255),
          score INTEGER NOT NULL,
          total_questions INTEGER NOT NULL,
          attempted_questions INTEGER NOT NULL,
          chapter_name VARCHAR(200),
          submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
      await dbPool.query(`
        CREATE TABLE IF NOT EXISTS contact_messages (
          id BIGSERIAL PRIMARY KEY,
          name VARCHAR(120) NOT NULL,
          email VARCHAR(160) NOT NULL,
          subject VARCHAR(200),
          message TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
    })().catch((err) => {
      dbInitPromise = null;
      throw err;
    });
  }

  await dbInitPromise;
  return dbPool;
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt$${salt}$${derived}`;
}

function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.startsWith("scrypt$")) {
    return false;
  }
  const parts = storedHash.split("$");
  if (parts.length !== 3) return false;
  const [, salt, expectedHex] = parts;
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHex, "hex");
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function toUserResponse(row) {
  return {
    id: Number(row.id),
    name: row.name,
    email: row.email,
    studentClass: row.student_class ?? null,
    board: row.board ?? null,
    phone: row.phone ?? null,
    createdAt: row.created_at,
    lastLoginAt: row.last_login_at,
  };
}

function toAttemptResponse(row) {
  const baseName = row.subject_name || null;
  const chapter = row.chapter_name || null;
  const displayName =
    chapter && chapter.trim()
      ? baseName
        ? `${baseName} — ${chapter}`
        : chapter
      : baseName;

  return {
    id: Number(row.id),
    subjectName: displayName,
    subjectCode: row.subject_code || null,
    score: Number(row.score),
    totalQuestions: Number(row.total_questions),
    attemptedQuestions: Number(row.attempted_questions),
    submittedAt: row.submitted_at,
  };
}

function blankToNull(value) {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length ? trimmed : null;
}

function extractBearerToken(req) {
  const header = req.headers?.authorization || req.headers?.Authorization || "";
  if (typeof header !== "string" || !header.startsWith("Bearer ")) {
    return null;
  }
  const token = header.slice("Bearer ".length).trim();
  return token.length ? token : null;
}

async function resolveSessionUser(db, req) {
  const token = extractBearerToken(req);
  if (!token) return null;

  const { rows } = await db.query(
    `SELECT u.*, s.expires_at
     FROM user_sessions s
     JOIN app_users u ON u.id = s.user_id
     WHERE s.token = $1`,
    [token],
  );
  if (!rows.length) return null;
  if (new Date(rows[0].expires_at).getTime() < Date.now()) {
    return null;
  }
  return rows[0];
}

async function createSession(db, userId) {
  const token = crypto.randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);
  await db.query(
    `INSERT INTO user_sessions (token, user_id, expires_at) VALUES ($1, $2, $3)`,
    [token, userId, expiresAt],
  );
  return token;
}

function resolveApiPath(req) {
  const url = new URL(req.url || "/", "http://localhost");
  const rewritten = req.query?.__path ?? url.searchParams.get("__path");
  if (rewritten) {
    const joined = Array.isArray(rewritten) ? rewritten.join("/") : String(rewritten);
    return `/api/${joined.replace(/^\/+|\/+$/g, "")}`;
  }
  return url.pathname.replace(/\/+$/, "") || "/";
}

async function readJsonBody(req) {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === "string") {
      return req.body.trim() ? JSON.parse(req.body) : {};
    }
    if (Buffer.isBuffer(req.body)) {
      const text = req.body.toString("utf8").trim();
      return text ? JSON.parse(text) : {};
    }
    return req.body;
  }

  const chunks = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  }
  const text = Buffer.concat(chunks).toString("utf8").trim();
  return text ? JSON.parse(text) : {};
}

function sendJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(payload));
}

function setCorsHeaders(req, res) {
  const origin = req.headers?.origin;
  if (origin) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type,Authorization,X-Admin-Token",
  );
}

export default async function handler(req, res) {
  setCorsHeaders(req, res);

  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }

  const method = (req.method || "GET").toUpperCase();
  const apiPath = resolveApiPath(req);

  try {
    // Health & Hello
    if (method === "GET" && apiPath === "/api/health") {
      return sendJson(res, 200, {
        status: "UP",
        service: "ExamSaathi API",
        storage: getDatabaseConnectionString() ? "postgres" : "question-bank",
      });
    }

    if (method === "GET" && apiPath === "/api/hello") {
      res.statusCode = 200;
      res.setHeader("Content-Type", "text/plain; charset=utf-8");
      res.end("Welcome to ExamSaathi Backend!");
      return;
    }

    if (method === "GET" && apiPath === "/api/bihar-board/updates") {
      return sendJson(res, 404, {
        message: "Live Bihar Board updates feed is not configured yet.",
      });
    }

    // Subjects
    if (method === "GET" && apiPath === "/api/subjects") {
      const bank = loadQuestionBank();
      return sendJson(res, 200, bank.subjects);
    }

    const subjectCodeMatch = apiPath.match(/^\/api\/subjects\/code\/(.+)$/);
    if (method === "GET" && subjectCodeMatch) {
      const bank = loadQuestionBank();
      const rawCode = decodeURIComponent(subjectCodeMatch[1]).trim().toLowerCase();
      const subject = bank.subjectsByCode.get(rawCode);
      if (!subject) {
        return sendJson(res, 404, {
          message: "This mock test is not available in the question bank yet.",
        });
      }
      return sendJson(res, 200, subject);
    }

    const subjectIdMatch = apiPath.match(/^\/api\/subjects\/(\d+)$/);
    if (method === "GET" && subjectIdMatch) {
      const bank = loadQuestionBank();
      const subject = bank.subjectsById.get(Number(subjectIdMatch[1]));
      if (!subject) {
        return sendJson(res, 404, { message: "Subject not found" });
      }
      return sendJson(res, 200, subject);
    }

    // Questions by subject (without leaking correctAnswer)
    const questionsSubjectMatch = apiPath.match(/^\/api\/questions\/subject\/(\d+)$/);
    if (method === "GET" && questionsSubjectMatch) {
      const bank = loadQuestionBank();
      const subjectId = Number(questionsSubjectMatch[1]);
      if (!bank.subjectsById.has(subjectId)) {
        return sendJson(res, 404, { message: "Subject not found" });
      }
      const questions = (bank.questionsBySubjectId.get(subjectId) || []).map((q) => ({
        id: q.id,
        questionEn: q.questionEn,
        questionHi: q.questionHi,
        options: q.options.map((opt) => ({
          id: opt.id,
          optionEn: opt.optionEn,
          optionHi: opt.optionHi,
          optionOrder: opt.optionOrder,
        })),
      }));
      return sendJson(res, 200, questions);
    }

    // Submit Mock Test & Score Server-Side
    if (method === "POST" && apiPath === "/api/questions/submit") {
      const bank = loadQuestionBank();
      const body = await readJsonBody(req);
      const subjectId = Number(body.subjectId);
      const answers = Array.isArray(body.answers) ? body.answers : [];

      if (!subjectId || !answers.length) {
        return sendJson(res, 400, {
          message: "A subject and at least one answer are required",
        });
      }

      const subject = bank.subjectsById.get(subjectId);
      const subjectQuestions = bank.questionsBySubjectId.get(subjectId) || [];
      if (!subject || !subjectQuestions.length) {
        return sendJson(res, 404, { message: "Subject not found" });
      }

      const uniqueIds = new Set(answers.map((a) => Number(a.questionId)));
      if (
        uniqueIds.size !== answers.length ||
        subjectQuestions.length !== answers.length
      ) {
        return sendJson(res, 400, {
          message: "Submit each question in this test exactly once",
        });
      }

      let score = 0;
      let attemptedQuestions = 0;
      const review = [];

      for (const answer of answers) {
        const question = bank.questionsById.get(Number(answer.questionId));
        if (!question || question.subjectId !== subjectId) {
          return sendJson(res, 400, { message: "Invalid subject for question" });
        }

        const correctOption = question.options.find((opt) => opt.correctAnswer);
        if (!correctOption) {
          return sendJson(res, 500, { message: "Correct answer not found" });
        }

        let selectedOption = null;
        if (
          answer.selectedOptionOrder !== null &&
          answer.selectedOptionOrder !== undefined
        ) {
          const order = Number(answer.selectedOptionOrder);
          selectedOption =
            question.options.find((opt) => opt.optionOrder === order) || null;
          if (!selectedOption) {
            return sendJson(res, 400, { message: "Invalid option" });
          }
          attemptedQuestions += 1;
        }

        const correct =
          selectedOption !== null && selectedOption.id === correctOption.id;
        if (correct) score += 1;

        review.push({
          questionId: question.id,
          questionEn: question.questionEn,
          questionHi: question.questionHi,
          selectedOptionOrder: selectedOption ? selectedOption.optionOrder : null,
          selectedOptionEn: selectedOption ? selectedOption.optionEn : null,
          selectedOptionHi: selectedOption ? selectedOption.optionHi : null,
          correctOptionOrder: correctOption.optionOrder,
          correctOptionEn: correctOption.optionEn,
          correctOptionHi: correctOption.optionHi,
          correct,
          explanationEn: question.explanationEn,
          explanationHi: question.explanationHi,
        });
      }

      // Persist attempt in Neon Postgres if configured
      try {
        const db = await getDb();
        if (db) {
          const user = await resolveSessionUser(db, req);
          await db.query(
            `INSERT INTO saved_test_attempts
               (user_id, subject_code, subject_name, score, total_questions, attempted_questions, chapter_name)
             VALUES ($1, $2, $3, $4, $5, $6, NULL)`,
            [
              user ? user.id : null,
              subject.code,
              subject.name,
              score,
              review.length,
              attemptedQuestions,
            ],
          );
        }
      } catch (dbErr) {
        console.error("Failed to save mock test attempt:", dbErr.message);
      }

      return sendJson(res, 200, {
        score,
        totalQuestions: review.length,
        review,
      });
    }

    // Contact Us
    if (method === "POST" && apiPath === "/api/contact") {
      const body = await readJsonBody(req);
      const name = typeof body.name === "string" ? body.name.trim() : "";
      const email =
        typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
      const subject =
        typeof body.subject === "string" && body.subject.trim()
          ? body.subject.trim()
          : "Website enquiry";
      const message = typeof body.message === "string" ? body.message.trim() : "";

      if (!name || !email || !message) {
        return sendJson(res, 400, {
          message: "Name, email, and message are required.",
        });
      }

      const db = await getDb();
      if (db) {
        const { rows } = await db.query(
          `INSERT INTO contact_messages (name, email, subject, message)
           VALUES ($1, $2, $3, $4)
           RETURNING id`,
          [name, email, subject, message],
        );
        return sendJson(res, 201, {
          id: Number(rows[0].id),
          message: "Message received. Thank you for reaching out!",
        });
      }

      console.info("[ExamSaathi Contact]", { name, email, subject, message });
      return sendJson(res, 201, {
        id: Date.now(),
        message: "Message received. Thank you for reaching out!",
      });
    }

    // Auth endpoints (backed by Neon Postgres; 503 triggers frontend local fallback when DB not set)
    if (apiPath.startsWith("/api/auth/")) {
      const db = await getDb();
      if (!db) {
        return sendJson(res, 503, {
          message: "Cloud database not configured yet.",
        });
      }

      if (method === "POST" && apiPath === "/api/auth/register") {
        const body = await readJsonBody(req);
        const name = typeof body.name === "string" ? body.name.trim() : "";
        const email =
          typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
        const password = typeof body.password === "string" ? body.password : "";

        if (!name || !email || password.length < 6) {
          return sendJson(res, 400, {
            message: "Please enter a valid name, email, and password (min 6 chars).",
          });
        }

        const existing = await db.query(
          `SELECT id FROM app_users WHERE LOWER(email) = $1`,
          [email],
        );
        if (existing.rows.length) {
          return sendJson(res, 409, {
            message: "An account with this email already exists. Please login.",
          });
        }

        const { rows } = await db.query(
          `INSERT INTO app_users
             (name, email, password_hash, student_class, board, phone, last_login_at)
           VALUES ($1, $2, $3, $4, $5, $6, NOW())
           RETURNING *`,
          [
            name,
            email,
            hashPassword(password),
            blankToNull(body.studentClass),
            blankToNull(body.board),
            blankToNull(body.phone),
          ],
        );

        const user = rows[0];
        const token = await createSession(db, user.id);
        return sendJson(res, 201, { token, user: toUserResponse(user) });
      }

      if (method === "POST" && apiPath === "/api/auth/login") {
        const body = await readJsonBody(req);
        const email =
          typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
        const password = typeof body.password === "string" ? body.password : "";

        const { rows } = await db.query(
          `SELECT * FROM app_users WHERE LOWER(email) = $1`,
          [email],
        );
        if (!rows.length || !verifyPassword(password, rows[0].password_hash)) {
          return sendJson(res, 401, { message: "Invalid email or password" });
        }

        const updated = await db.query(
          `UPDATE app_users SET last_login_at = NOW(), updated_at = NOW() WHERE id = $1 RETURNING *`,
          [rows[0].id],
        );
        const user = updated.rows[0];
        const token = await createSession(db, user.id);
        return sendJson(res, 200, { token, user: toUserResponse(user) });
      }

      if (method === "POST" && apiPath === "/api/auth/logout") {
        const token = extractBearerToken(req);
        if (token) {
          await db.query(`DELETE FROM user_sessions WHERE token = $1`, [token]);
        }
        res.statusCode = 204;
        res.end();
        return;
      }

      // Protected /api/auth/me* routes
      const currentUser = await resolveSessionUser(db, req);
      if (!currentUser) {
        return sendJson(res, 401, {
          message: "Session expired. Please login again.",
        });
      }

      if (method === "GET" && apiPath === "/api/auth/me") {
        return sendJson(res, 200, toUserResponse(currentUser));
      }

      if (method === "PUT" && apiPath === "/api/auth/me") {
        const body = await readJsonBody(req);
        const name = typeof body.name === "string" ? body.name.trim() : "";
        if (!name) {
          return sendJson(res, 400, { message: "Name is required." });
        }

        const { rows } = await db.query(
          `UPDATE app_users
           SET name = $1, student_class = $2, board = $3, phone = $4, updated_at = NOW()
           WHERE id = $5
           RETURNING *`,
          [
            name,
            blankToNull(body.studentClass),
            blankToNull(body.board),
            blankToNull(body.phone),
            currentUser.id,
          ],
        );
        return sendJson(res, 200, toUserResponse(rows[0]));
      }

      if (method === "GET" && apiPath === "/api/auth/me/attempts") {
        const { rows } = await db.query(
          `SELECT * FROM saved_test_attempts
           WHERE user_id = $1
           ORDER BY submitted_at DESC
           LIMIT 100`,
          [currentUser.id],
        );
        return sendJson(res, 200, rows.map(toAttemptResponse));
      }

      if (method === "POST" && apiPath === "/api/auth/me/chapter-attempts") {
        const body = await readJsonBody(req);
        const subjectCode =
          typeof body.subjectCode === "string"
            ? body.subjectCode.trim().toLowerCase()
            : "";
        const rawSubjectName =
          typeof body.subjectName === "string" ? body.subjectName.trim() : "";
        const classNumber =
          typeof body.classNumber === "string" ? body.classNumber.trim() : "";
        const chapterName =
          typeof body.chapterName === "string" ? body.chapterName.trim() : "";

        const label = classNumber
          ? `Class ${classNumber} ${rawSubjectName}`
          : rawSubjectName;
        const totalQuestions = Math.max(1, Number(body.totalQuestions) || 1);
        const safeAttempted = Math.min(
          Math.max(0, Number(body.attemptedQuestions) || 0),
          totalQuestions,
        );
        const safeScore = Math.min(
          Math.max(0, Number(body.score) || 0),
          safeAttempted,
        );

        const { rows } = await db.query(
          `INSERT INTO saved_test_attempts
             (user_id, subject_code, subject_name, score, total_questions, attempted_questions, chapter_name)
           VALUES ($1, $2, $3, $4, $5, $6, $7)
           RETURNING *`,
          [
            currentUser.id,
            subjectCode || null,
            label || null,
            safeScore,
            totalQuestions,
            safeAttempted,
            chapterName || null,
          ],
        );
        return sendJson(res, 201, toAttemptResponse(rows[0]));
      }
    }

    return sendJson(res, 404, { message: "API route not found" });
  } catch (error) {
    console.error("ExamSaathi API error:", error);
    return sendJson(res, 500, {
      message: error?.message || "Internal server error",
    });
  }
}
