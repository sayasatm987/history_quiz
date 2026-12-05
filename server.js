'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const zlib = require('node:zlib');
const { parseDocxBuffer, parsePlainTextQuiz } = require('./lib/docxParser');

const PORT = Number(process.env.PORT || 3000);
const ROOT_DIR = __dirname;
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const DATA_DIR = path.join(ROOT_DIR, 'data');
const QUIZZES_FILE = path.join(DATA_DIR, 'quizzes.json');
const RUNTIME_URL_FILE = path.join(DATA_DIR, 'public-url.txt');

fs.mkdirSync(DATA_DIR, { recursive: true });

// ---------------------------------------------------------------------------
// Minimal .docx generator for sample template download (zero dependencies)
// ---------------------------------------------------------------------------
function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc ^= buf[i];
    for (let j = 0; j < 8; j++) {
      crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function buildMinimalZip(entries) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBuf = Buffer.from(entry.name, 'utf8');
    const rawBuf = Buffer.from(entry.content, 'utf8');
    const compBuf = zlib.deflateRawSync(rawBuf);
    const crc = crc32(rawBuf);

    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0, 6);
    local.writeUInt16LE(8, 8);
    local.writeUInt16LE(0, 10);
    local.writeUInt16LE(0, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(compBuf.length, 18);
    local.writeUInt32LE(rawBuf.length, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    local.writeUInt16LE(0, 28);

    localParts.push(local, nameBuf, compBuf);

    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0, 8);
    central.writeUInt16LE(8, 10);
    central.writeUInt16LE(0, 12);
    central.writeUInt16LE(0, 14);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(compBuf.length, 20);
    central.writeUInt32LE(rawBuf.length, 24);
    central.writeUInt16LE(nameBuf.length, 28);
    central.writeUInt16LE(0, 30);
    central.writeUInt16LE(0, 32);
    central.writeUInt16LE(0, 34);
    central.writeUInt16LE(0, 36);
    central.writeUInt32LE(0, 38);
    central.writeUInt32LE(offset, 42);

    centralParts.push(central, nameBuf);
    offset += local.length + nameBuf.length + compBuf.length;
  }

  const cdBuf = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(cdBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, cdBuf, eocd]);
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function generateDocxFromQuiz(quiz) {
  const paragraphs = [];
  if (quiz.title) {
    paragraphs.push(`<w:p><w:r><w:rPr><w:b/></w:rPr><w:t>${escapeXml(quiz.title)}</w:t></w:r></w:p>`);
    paragraphs.push('<w:p/>');
  }
  quiz.questions.forEach((q, idx) => {
    const qNum = q.number || idx + 1;
    paragraphs.push(`<w:p><w:r><w:rPr><w:b/></w:rPr><w:t>${escapeXml(`${qNum}. ${q.question}`)}</w:t></w:r></w:p>`);
    q.options.forEach((opt, oIdx) => {
      const prefix = opt.isCorrect ? `✓ ${oIdx + 1}. ` : `${oIdx + 1}. `;
      const end = oIdx === q.options.length - 1 ? '.' : ';';
      const cleaned = String(opt.text || '').replace(/[;.]$/, '');
      paragraphs.push(`<w:p><w:r><w:t>${escapeXml(`${prefix}${cleaned}${end}`)}</w:t></w:r></w:p>`);
    });
    paragraphs.push('<w:p/>');
  });

  const docXml =
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' +
    paragraphs.join('') +
    '</w:body></w:document>';

  const contentTypes =
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
    '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
    '<Default Extension="xml" ContentType="application/xml"/>' +
    '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>' +
    '</Types>';

  const rels =
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>' +
    '</Relationships>';

  return buildMinimalZip([
    { name: '[Content_Types].xml', content: contentTypes },
    { name: '_rels/.rels', content: rels },
    { name: 'word/document.xml', content: docXml }
  ]);
}

// ---------------------------------------------------------------------------
// Persistent Quiz Store & Preloader
// ---------------------------------------------------------------------------
let quizzes = [];

function saveQuizzes() {
  const tmp = `${QUIZZES_FILE}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(quizzes, null, 2), 'utf8');
  fs.renameSync(tmp, QUIZZES_FILE);
}

function seedQuizzesIfNeeded() {
  if (fs.existsSync(QUIZZES_FILE)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(QUIZZES_FILE, 'utf8'));
      if (Array.isArray(parsed) && parsed.length > 0) {
        quizzes = parsed;
        return;
      }
    } catch (_) {
      // Rebuild seed if corrupted
    }
  }

  const seeded = [];
  const docxFiles = fs.readdirSync(ROOT_DIR).filter((f) => f.toLowerCase().endsWith('.docx') && !f.startsWith('~$'));

  for (const fileName of docxFiles) {
    try {
      const buf = fs.readFileSync(path.join(ROOT_DIR, fileName));
      const parsed = parseDocxBuffer(buf);
      if (parsed.questions.length > 0) {
        const baseTitle = parsed.title || fileName.replace(/\.docx$/i, '');
        seeded.push({
          id: 'kaz-history-full',
          title: baseTitle,
          description: `Импортировано из файла Word (${parsed.questions.length} вопросов)`,
          defaultDuration: 20,
          createdAt: new Date().toISOString(),
          sourceFile: fileName,
          questions: parsed.questions.map((q, idx) => ({
            id: `q-${idx + 1}`,
            number: q.number || idx + 1,
            question: q.question,
            durationSec: null,
            options: q.options
          }))
        });

        if (parsed.questions.length >= 30) {
          seeded.push({
            id: 'kaz-history-1-30',
            title: `${baseTitle} (1-30)`,
            description: 'Первые 30 экзаменационных вопросов для быстрой игры',
            defaultDuration: 20,
            createdAt: new Date().toISOString(),
            sourceFile: fileName,
            questions: parsed.questions.slice(0, 30).map((q, idx) => ({
              id: `q30-${idx + 1}`,
              number: q.number || idx + 1,
              question: q.question,
              durationSec: null,
              options: q.options
            }))
          });
        }
      }
    } catch (err) {
      console.error(`Failed to preload ${fileName}:`, err.message);
    }
  }

  if (seeded.length === 0) {
    seeded.push({
      id: 'sample-history',
      title: 'Пример викторины по истории',
      description: 'Демонстрационный набор в формате Word с галочкой ✓',
      defaultDuration: 20,
      createdAt: new Date().toISOString(),
      questions: [
        {
          id: 'q-1',
          number: 1,
          question: 'В какой период истории человечества огонь добывали путем трения?',
          durationSec: null,
          options: [
            { text: 'в палеолите', isCorrect: true },
            { text: 'в эпоху железа', isCorrect: false },
            { text: 'в мезолите', isCorrect: false },
            { text: 'в неолите', isCorrect: false },
            { text: 'в эпоху бронзы', isCorrect: false }
          ]
        }
      ]
    });
  }

  quizzes = seeded;
  saveQuizzes();
}

seedQuizzesIfNeeded();

function sanitizeQuizPayload(body, existingId = null) {
  const title = String(body.title || '').trim().slice(0, 160);
  if (!title) throw new Error('Quiz title is required.');

  const description = String(body.description || '').trim().slice(0, 320);
  const defaultDuration = Math.min(300, Math.max(5, Math.round(Number(body.defaultDuration) || 20)));

  if (!Array.isArray(body.questions) || body.questions.length === 0) {
    throw new Error('Add at least one question to save the quiz.');
  }

  const questions = body.questions.map((q, idx) => {
    const qText = String(q.question || '').trim();
    if (!qText) throw new Error(`Question #${idx + 1} has empty text.`);
    const rawOpts = Array.isArray(q.options) ? q.options : [];
    const options = rawOpts
      .map((o) => ({
        text: String(o.text || '').trim(),
        isCorrect: Boolean(o.isCorrect)
      }))
      .filter((o) => o.text.length > 0)
      .slice(0, 6);

    if (options.length < 2) {
      throw new Error(`Question #${idx + 1} needs at least 2 answer options.`);
    }
    if (!options.some((o) => o.isCorrect)) {
      options[0].isCorrect = true;
    }
    const customDur = q.durationSec ? Math.min(300, Math.max(5, Math.round(Number(q.durationSec)))) : null;
    return {
      id: q.id || `q-${idx + 1}-${crypto.randomBytes(2).toString('hex')}`,
      number: Number(q.number) || idx + 1,
      question: qText,
      durationSec: customDur,
      options
    };
  });

  return {
    id: existingId || `quiz-${Date.now().toString(36)}-${crypto.randomBytes(3).toString('hex')}`,
    title,
    description,
    defaultDuration,
    createdAt: body.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    questions
  };
}

// ---------------------------------------------------------------------------
// Live Multiplayer Rooms (Game PIN + Server-Sent Events)
// ---------------------------------------------------------------------------
const rooms = new Map();

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function generatePin() {
  for (let attempt = 0; attempt < 100; attempt++) {
    const pin = String(Math.floor(100000 + Math.random() * 900000));
    if (!rooms.has(pin)) return pin;
  }
  return String(Date.now()).slice(-6);
}

function buildDeckFromConfig(quiz, config = {}) {
  let pool = quiz.questions.map((q, idx) => ({
    ...q,
    number: q.number || idx + 1
  }));

  const subsetMode = config.subsetMode || 'all';
  if (subsetMode === 'range') {
    const from = Math.max(1, Number(config.rangeFrom) || 1);
    const to = Math.max(from, Number(config.rangeTo) || pool.length);
    const filtered = pool.filter((q, idx) => {
      const pos = idx + 1;
      return pos >= from && pos <= to;
    });
    if (filtered.length > 0) pool = filtered;
  }

  if (config.shuffleQuestions) {
    pool = shuffleArray(pool);
  }

  if (subsetMode === 'random') {
    const count = Math.max(1, Math.min(pool.length, Number(config.randomCount) || 20));
    pool = shuffleArray(pool).slice(0, count);
  }

  const shuffleOptions = config.shuffleOptions !== false;
  const overrideDur = Number(config.durationSec) > 0 ? Math.min(300, Math.max(5, Math.round(Number(config.durationSec)))) : null;

  return pool.map((q, deckIdx) => {
    const opts = shuffleOptions ? shuffleArray(q.options) : q.options.map((o) => ({ ...o }));
    const correctIndex = opts.findIndex((o) => o.isCorrect);
    return {
      deckIndex: deckIdx,
      number: q.number,
      question: q.question,
      durationSec: overrideDur || q.durationSec || quiz.defaultDuration || 20,
      options: opts.map((o) => o.text),
      correctIndex: correctIndex >= 0 ? correctIndex : 0
    };
  });
}

function serializeRoomForViewer(room, token) {
  const isHost = token && token === room.hostToken;
  const player = token ? room.players.get(token) : null;
  const currentQ = room.currentIndex >= 0 && room.currentIndex < room.deck.length ? room.deck[room.currentIndex] : null;

  const leaderboard = [...room.players.values()]
    .sort((a, b) => b.score - a.score || a.totalTimeMs - b.totalTimeMs)
    .map((p, i) => ({
      id: p.id,
      nickname: p.nickname,
      score: p.score,
      streak: p.streak,
      correctCount: p.correctCount,
      rank: i + 1,
      answeredCurrent: room.currentIndex >= 0 ? p.answers.has(room.currentIndex) : false
    }));

  const base = {
    pin: room.pin,
    quizTitle: room.quizTitle,
    status: room.status, // 'lobby' | 'question' | 'reveal' | 'finished'
    role: isHost ? 'host' : player ? 'player' : 'spectator',
    totalQuestions: room.deck.length,
    currentIndex: room.currentIndex,
    playerCount: room.players.size,
    answeredCount: room.currentIndex >= 0
      ? [...room.players.values()].filter((p) => p.answers.has(room.currentIndex)).length
      : 0,
    serverNow: Date.now(),
    leaderboard
  };

  if (currentQ && (room.status === 'question' || room.status === 'reveal')) {
    const qView = {
      deckIndex: currentQ.deckIndex,
      number: currentQ.number,
      question: currentQ.question,
      durationSec: currentQ.durationSec,
      options: currentQ.options,
      startedAt: room.questionStartedAt,
      endsAt: room.questionEndsAt
    };

    if (room.status === 'reveal') {
      qView.correctIndex = currentQ.correctIndex;
      qView.correctText = currentQ.options[currentQ.correctIndex];
      const counts = currentQ.options.map(() => 0);
      for (const p of room.players.values()) {
        const ans = p.answers.get(room.currentIndex);
        if (ans && ans.optionIndex >= 0 && ans.optionIndex < counts.length) {
          counts[ans.optionIndex]++;
        }
      }
      qView.optionCounts = counts;
    }
    base.currentQuestion = qView;
  }

  if (player) {
    const curAns = room.currentIndex >= 0 ? player.answers.get(room.currentIndex) : null;
    const rankIndex = leaderboard.findIndex((p) => p.id === player.id);
    base.me = {
      id: player.id,
      nickname: player.nickname,
      score: player.score,
      streak: player.streak,
      correctCount: player.correctCount,
      rank: rankIndex >= 0 ? rankIndex + 1 : 1,
      selectedOption: curAns ? curAns.optionIndex : null,
      lastResult: room.status === 'reveal'
        ? (curAns
          ? {
              answered: true,
              optionIndex: curAns.optionIndex,
              isCorrect: curAns.isCorrect,
              pointsEarned: curAns.pointsEarned,
              timeMs: curAns.timeMs
            }
          : { answered: false, optionIndex: null, isCorrect: false, pointsEarned: 0, timeMs: null })
        : null
    };

    if (room.status === 'finished') {
      base.myReview = room.deck.map((q, idx) => {
        const ans = player.answers.get(idx);
        const pickedIdx = ans ? ans.optionIndex : null;
        const isCorrect = Boolean(ans && ans.isCorrect);
        return {
          deckIndex: idx,
          number: q.number,
          question: q.question,
          yourOptionIndex: pickedIdx,
          yourAnswer: pickedIdx !== null && pickedIdx >= 0 ? q.options[pickedIdx] : null,
          correctAnswer: q.options[q.correctIndex],
          isCorrect,
          pointsEarned: ans ? ans.pointsEarned : 0,
          timeMs: ans ? ans.timeMs : null
        };
      });
    }
  }

  if (isHost && room.status === 'finished') {
    base.hostSummary = room.deck.map((q, idx) => {
      let right = 0;
      let wrong = 0;
      for (const p of room.players.values()) {
        const ans = p.answers.get(idx);
        if (ans && ans.isCorrect) right++;
        else wrong++;
      }
      return {
        deckIndex: idx,
        number: q.number,
        question: q.question,
        correctAnswer: q.options[q.correctIndex],
        rightCount: right,
        wrongCount: wrong
      };
    });
  }

  return base;
}

function broadcastRoom(room) {
  for (const client of room.subscribers) {
    try {
      const payload = serializeRoomForViewer(room, client.token);
      client.res.write(`event: room\ndata: ${JSON.stringify(payload)}\n\n`);
    } catch (_) {
      room.subscribers.delete(client);
    }
  }
}

function revealCurrentQuestion(room) {
  if (room.status !== 'question') return;
  if (room.timerHandle) {
    clearTimeout(room.timerHandle);
    room.timerHandle = null;
  }
  // Reset streak for players who did not answer before timeout
  for (const p of room.players.values()) {
    if (!p.answers.has(room.currentIndex)) {
      p.streak = 0;
    }
  }
  room.status = 'reveal';
  broadcastRoom(room);
}

function startQuestionAtIndex(room, index) {
  if (room.timerHandle) {
    clearTimeout(room.timerHandle);
    room.timerHandle = null;
  }
  if (index >= room.deck.length) {
    room.status = 'finished';
    broadcastRoom(room);
    return;
  }
  room.currentIndex = index;
  room.status = 'question';
  const q = room.deck[index];
  const durMs = q.durationSec * 1000;
  room.questionStartedAt = Date.now();
  room.questionEndsAt = room.questionStartedAt + durMs;
  room.timerHandle = setTimeout(() => {
    revealCurrentQuestion(room);
  }, durMs + 250);
  broadcastRoom(room);
}

// Cleanup stale rooms older than 6 hours
setInterval(() => {
  const cutoff = Date.now() - 6 * 3600 * 1000;
  for (const [pin, room] of rooms.entries()) {
    if (room.createdAt < cutoff) {
      if (room.timerHandle) clearTimeout(room.timerHandle);
      rooms.delete(pin);
    }
  }
}, 10 * 60 * 1000).unref();

// Heartbeat for SSE streams so reverse proxies / tunnels stay open
setInterval(() => {
  for (const room of rooms.values()) {
    for (const client of room.subscribers) {
      try {
        client.res.write(': ping\n\n');
      } catch (_) {
        room.subscribers.delete(client);
      }
    }
  }
}, 15000).unref();

// ---------------------------------------------------------------------------
// HTTP Helpers & Router
// ---------------------------------------------------------------------------
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon'
};

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function readRawBody(req, maxBytes = 25 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        req.destroy();
        reject(new Error('Payload exceeds 25 MB limit.'));
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

async function readJsonBody(req) {
  const raw = await readRawBody(req, 15 * 1024 * 1024);
  if (!raw.length) return {};
  return JSON.parse(raw.toString('utf8'));
}

function getDetectedPublicUrl(req) {
  if (fs.existsSync(RUNTIME_URL_FILE)) {
    const saved = fs.readFileSync(RUNTIME_URL_FILE, 'utf8').trim();
    if (saved) return saved;
  }
  const proto = req.headers['x-forwarded-proto'] || 'http';
  const host = req.headers['x-forwarded-host'] || req.headers.host || `localhost:${PORT}`;
  return `${proto}://${host}`;
}

const server = http.createServer(async (req, res) => {
  try {
    const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const pathname = urlObj.pathname;

    // --- Info & Health ---
    if (req.method === 'GET' && pathname === '/api/info') {
      return sendJson(res, 200, {
        ok: true,
        publicUrl: getDetectedPublicUrl(req),
        quizCount: quizzes.length
      });
    }

    // --- Sample Word (.docx) Download ---
    if (req.method === 'GET' && pathname === '/api/sample-docx') {
      const sampleQuiz = {
        title: 'Пример вопросов для импорта',
        questions: [
          {
            number: 1,
            question: 'В какой период истории человечества огонь добывали путем трения?',
            options: [
              { text: 'в палеолите', isCorrect: true },
              { text: 'в эпоху железа', isCorrect: false },
              { text: 'в мезолите', isCorrect: false },
              { text: 'в неолите', isCorrect: false },
              { text: 'в эпоху бронзы', isCorrect: false }
            ]
          },
          {
            number: 2,
            question: 'Какой город был столицей Западнотюркского каганата?',
            options: [
              { text: 'Отрар', isCorrect: false },
              { text: 'Суяб', isCorrect: true },
              { text: 'Сыгнак', isCorrect: false },
              { text: 'Тараз', isCorrect: false },
              { text: 'Сарайчик', isCorrect: false }
            ]
          },
          {
            number: 3,
            question: 'В каком году Республика Казахстан провозгласила государственную независимость?',
            options: [
              { text: '1989 год', isCorrect: false },
              { text: '1990 год', isCorrect: false },
              { text: '1991 год', isCorrect: true },
              { text: '1993 год', isCorrect: false },
              { text: '1995 год', isCorrect: false }
            ]
          }
        ]
      };
      const docxBuf = generateDocxFromQuiz(sampleQuiz);
      res.writeHead(200, {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'Content-Disposition': 'attachment; filename="quizwerk-sample-template.docx"',
        'Content-Length': docxBuf.length
      });
      return res.end(docxBuf);
    }

    // --- Export existing quiz to .docx ---
    const exportMatch = /^\/api\/quizzes\/([^/]+)\/docx$/.exec(pathname);
    if (req.method === 'GET' && exportMatch) {
      const quiz = quizzes.find((q) => q.id === decodeURIComponent(exportMatch[1]));
      if (!quiz) return sendJson(res, 404, { error: 'Quiz not found.' });
      const docxBuf = generateDocxFromQuiz(quiz);
      res.writeHead(200, {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'Content-Disposition': `attachment; filename="${encodeURIComponent(quiz.id)}.docx"`,
        'Content-Length': docxBuf.length
      });
      return res.end(docxBuf);
    }

    // --- Import Word (.docx) ---
    if (req.method === 'POST' && pathname === '/api/import-docx') {
      const contentType = String(req.headers['content-type'] || '');
      let fileBuf;
      let fileName = 'imported.docx';

      if (contentType.includes('application/json')) {
        const body = await readJsonBody(req);
        if (!body.base64) return sendJson(res, 400, { error: 'Missing base64 .docx data.' });
        fileBuf = Buffer.from(body.base64, 'base64');
        fileName = String(body.filename || fileName);
      } else {
        fileBuf = await readRawBody(req);
        if (req.headers['x-filename']) {
          try {
            fileName = decodeURIComponent(String(req.headers['x-filename']));
          } catch (_) {
            fileName = String(req.headers['x-filename']);
          }
        }
      }

      if (!fileBuf || fileBuf.length < 22) {
        return sendJson(res, 400, { error: 'Uploaded file is empty or not a valid .docx document.' });
      }

      const parsed = parseDocxBuffer(fileBuf);
      if (!parsed.questions.length) {
        return sendJson(res, 422, {
          error: 'No numbered questions found. Format each question as "1. Question?" followed by options "✓ 1. Correct" and "2. Option".'
        });
      }

      const inferredTitle = parsed.title || fileName.replace(/\.docx$/i, '').trim() || 'Imported Quiz';
      return sendJson(res, 200, {
        title: inferredTitle,
        questionCount: parsed.questions.length,
        questions: parsed.questions
      });
    }

    // --- Import Plain Text ---
    if (req.method === 'POST' && pathname === '/api/import-text') {
      const body = await readJsonBody(req);
      const parsed = parsePlainTextQuiz(body.text || '');
      if (!parsed.questions.length) {
        return sendJson(res, 422, {
          error: 'No questions parsed. Check that questions start with "1." and answers use "✓ 1." and "2.".'
        });
      }
      return sendJson(res, 200, {
        title: body.title || parsed.title || 'Imported Quiz',
        questionCount: parsed.questions.length,
        questions: parsed.questions
      });
    }

    // --- Quizzes Collection ---
    if (req.method === 'GET' && pathname === '/api/quizzes') {
      const list = quizzes.map((q) => ({
        id: q.id,
        title: q.title,
        description: q.description || '',
        defaultDuration: q.defaultDuration || 20,
        questionCount: q.questions.length,
        createdAt: q.createdAt
      }));
      return sendJson(res, 200, { quizzes: list });
    }

    if (req.method === 'POST' && pathname === '/api/quizzes') {
      const body = await readJsonBody(req);
      const created = sanitizeQuizPayload(body);
      quizzes.unshift(created);
      saveQuizzes();
      return sendJson(res, 201, { quiz: created });
    }

    const quizMatch = /^\/api\/quizzes\/([^/]+)$/.exec(pathname);
    if (quizMatch) {
      const quizId = decodeURIComponent(quizMatch[1]);
      const idx = quizzes.findIndex((q) => q.id === quizId);
      if (idx === -1) return sendJson(res, 404, { error: 'Quiz not found.' });

      if (req.method === 'GET') {
        return sendJson(res, 200, { quiz: quizzes[idx] });
      }
      if (req.method === 'PUT') {
        const body = await readJsonBody(req);
        const updated = sanitizeQuizPayload({ ...quizzes[idx], ...body }, quizId);
        quizzes[idx] = updated;
        saveQuizzes();
        return sendJson(res, 200, { quiz: updated });
      }
      if (req.method === 'DELETE') {
        const [removed] = quizzes.splice(idx, 1);
        saveQuizzes();
        return sendJson(res, 200, { deleted: removed.id });
      }
    }

    // --- Live Multiplayer Rooms ---
    if (req.method === 'POST' && pathname === '/api/rooms') {
      const body = await readJsonBody(req);
      const quiz = quizzes.find((q) => q.id === body.quizId);
      if (!quiz) return sendJson(res, 404, { error: 'Selected quiz was not found.' });

      const deck = buildDeckFromConfig(quiz, body);
      if (!deck.length) return sendJson(res, 400, { error: 'Selected range contains zero questions.' });

      const pin = generatePin();
      const hostToken = crypto.randomBytes(16).toString('hex');
      const room = {
        pin,
        hostToken,
        quizId: quiz.id,
        quizTitle: quiz.title,
        status: 'lobby',
        deck,
        currentIndex: -1,
        questionStartedAt: 0,
        questionEndsAt: 0,
        timerHandle: null,
        players: new Map(),
        subscribers: new Set(),
        createdAt: Date.now()
      };
      rooms.set(pin, room);
      return sendJson(res, 201, {
        pin,
        hostToken,
        room: serializeRoomForViewer(room, hostToken)
      });
    }

    const roomEventsMatch = /^\/api\/rooms\/(\d{6})\/events$/.exec(pathname);
    if (req.method === 'GET' && roomEventsMatch) {
      const pin = roomEventsMatch[1];
      const room = rooms.get(pin);
      if (!room) return sendJson(res, 404, { error: 'Game PIN not found.' });

      const token = urlObj.searchParams.get('token') || '';
      res.writeHead(200, {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform',
        Connection: 'keep-alive',
        'X-Accel-Buffering': 'no'
      });

      const subscriber = { res, token };
      room.subscribers.add(subscriber);

      // Push initial snapshot immediately
      res.write(`event: room\ndata: ${JSON.stringify(serializeRoomForViewer(room, token))}\n\n`);

      req.on('close', () => {
        room.subscribers.delete(subscriber);
      });
      return;
    }

    const roomBaseMatch = /^\/api\/rooms\/(\d{6})(?:\/([a-z-]+))?$/.exec(pathname);
    if (roomBaseMatch) {
      const pin = roomBaseMatch[1];
      const action = roomBaseMatch[2] || '';
      const room = rooms.get(pin);
      if (!room) return sendJson(res, 404, { error: 'Game room with this PIN does not exist or has ended.' });

      if (req.method === 'GET' && !action) {
        const token = urlObj.searchParams.get('token') || '';
        return sendJson(res, 200, { room: serializeRoomForViewer(room, token) });
      }

      if (req.method === 'POST' && action === 'join') {
        const body = await readJsonBody(req);
        const nickname = String(body.nickname || '').trim().slice(0, 28);
        if (!nickname) return sendJson(res, 400, { error: 'Enter a nickname to join the room.' });
        if (room.status === 'finished') {
          return sendJson(res, 400, { error: 'This game has already finished.' });
        }

        // Reuse existing player session if token supplied
        if (body.playerToken && room.players.has(body.playerToken)) {
          const existing = room.players.get(body.playerToken);
          existing.nickname = nickname;
          broadcastRoom(room);
          return sendJson(res, 200, {
            playerToken: body.playerToken,
            room: serializeRoomForViewer(room, body.playerToken)
          });
        }

        const playerToken = crypto.randomBytes(14).toString('hex');
        const player = {
          id: crypto.randomBytes(4).toString('hex'),
          nickname,
          score: 0,
          streak: 0,
          correctCount: 0,
          totalTimeMs: 0,
          answers: new Map()
        };
        room.players.set(playerToken, player);
        broadcastRoom(room);
        return sendJson(res, 200, {
          playerToken,
          room: serializeRoomForViewer(room, playerToken)
        });
      }

      if (req.method === 'POST' && action === 'start') {
        const body = await readJsonBody(req);
        if (body.hostToken !== room.hostToken) return sendJson(res, 403, { error: 'Host authorization required.' });
        if (room.status !== 'lobby') return sendJson(res, 400, { error: 'Game already started.' });
        startQuestionAtIndex(room, 0);
        return sendJson(res, 200, { room: serializeRoomForViewer(room, room.hostToken) });
      }

      if (req.method === 'POST' && action === 'answer') {
        const body = await readJsonBody(req);
        const player = room.players.get(body.playerToken || '');
        if (!player) return sendJson(res, 403, { error: 'Player session not found in room.' });
        if (room.status !== 'question') return sendJson(res, 400, { error: 'Question is no longer accepting answers.' });
        if (player.answers.has(room.currentIndex)) {
          return sendJson(res, 200, { room: serializeRoomForViewer(room, body.playerToken) });
        }

        const q = room.deck[room.currentIndex];
        const optionIndex = Number(body.optionIndex);
        if (!Number.isInteger(optionIndex) || optionIndex < 0 || optionIndex >= q.options.length) {
          return sendJson(res, 400, { error: 'Invalid option index.' });
        }

        const now = Date.now();
        const elapsedMs = Math.max(0, Math.min(q.durationSec * 1000, now - room.questionStartedAt));
        const isCorrect = optionIndex === q.correctIndex;
        let pointsEarned = 0;

        if (isCorrect) {
          const speedRatio = 1 - elapsedMs / (q.durationSec * 1000 * 2);
          const basePoints = Math.round(1000 * Math.max(0.5, Math.min(1, speedRatio)));
          player.streak += 1;
          const streakBonus = Math.min(300, (player.streak - 1) * 100);
          pointsEarned = basePoints + streakBonus;
          player.score += pointsEarned;
          player.correctCount += 1;
        } else {
          player.streak = 0;
        }
        player.totalTimeMs += elapsedMs;

        player.answers.set(room.currentIndex, {
          optionIndex,
          isCorrect,
          pointsEarned,
          timeMs: elapsedMs
        });

        // Reveal immediately if every player in the room has answered
        const allAnswered =
          room.players.size > 0 &&
          [...room.players.values()].every((p) => p.answers.has(room.currentIndex));

        if (allAnswered) {
          revealCurrentQuestion(room);
        } else {
          broadcastRoom(room);
        }

        return sendJson(res, 200, { room: serializeRoomForViewer(room, body.playerToken) });
      }

      if (req.method === 'POST' && action === 'reveal') {
        const body = await readJsonBody(req);
        if (body.hostToken !== room.hostToken) return sendJson(res, 403, { error: 'Host authorization required.' });
        revealCurrentQuestion(room);
        return sendJson(res, 200, { room: serializeRoomForViewer(room, room.hostToken) });
      }

      if (req.method === 'POST' && action === 'next') {
        const body = await readJsonBody(req);
        if (body.hostToken !== room.hostToken) return sendJson(res, 403, { error: 'Host authorization required.' });
        if (room.status === 'question') {
          revealCurrentQuestion(room);
        } else if (room.status === 'reveal') {
          startQuestionAtIndex(room, room.currentIndex + 1);
        }
        return sendJson(res, 200, { room: serializeRoomForViewer(room, room.hostToken) });
      }
    }

    // --- Static Files ---
    let relPath = pathname === '/' ? '/index.html' : pathname;
    const safePath = path.normalize(relPath).replace(/^(\.\.[/\\])+/, '');
    let fullPath = path.join(PUBLIC_DIR, safePath);

    if (!fullPath.startsWith(PUBLIC_DIR)) {
      res.writeHead(403);
      return res.end('Forbidden');
    }

    if (!fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
      fullPath = path.join(PUBLIC_DIR, 'index.html');
    }

    if (!fs.existsSync(fullPath)) {
      res.writeHead(404);
      return res.end('Not found');
    }

    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=300'
    });
    fs.createReadStream(fullPath).pipe(res);
  } catch (err) {
    sendJson(res, 400, { error: err.message || 'Unexpected server error.' });
  }
});

if (require.main === module) {
  server.listen(PORT, '0.0.0.0', () => {
    console.log(`QUIZWERK server listening on http://localhost:${PORT}`);
  });
}

module.exports = { server };
