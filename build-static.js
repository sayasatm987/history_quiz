'use strict';

const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const { parseDocxBuffer } = require('./lib/docxParser');

const ROOT_DIR = __dirname;
const DATA_DIR = path.join(ROOT_DIR, 'data');
const QUIZZES_FILE = path.join(DATA_DIR, 'quizzes.json');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const EXPORTS_DIR = path.join(PUBLIC_DIR, 'exports');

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
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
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

function loadQuizzes() {
  if (fs.existsSync(QUIZZES_FILE)) {
    const parsed = JSON.parse(fs.readFileSync(QUIZZES_FILE, 'utf8'));
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  }

  const seeded = [];
  const docxFiles = fs.readdirSync(ROOT_DIR).filter((f) => f.toLowerCase().endsWith('.docx') && !f.startsWith('~$'));
  for (const fileName of docxFiles) {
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
  }
  return seeded;
}

function buildStatic() {
  const quizzes = loadQuizzes();
  if (!quizzes.length) {
    throw new Error('No quizzes found to build static bundle.');
  }

  fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  fs.mkdirSync(EXPORTS_DIR, { recursive: true });

  const safeJson = JSON.stringify(quizzes)
    .replace(/</g, '\\u003c')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');

  const dataJs = `'use strict';\nwindow.QUIZWERK_DATA = ${safeJson};\n`;
  fs.writeFileSync(path.join(PUBLIC_DIR, 'quizzes-data.js'), dataJs, 'utf8');

  for (const quiz of quizzes) {
    const safeId = String(quiz.id || 'quiz').replace(/[^a-zA-Z0-9._-]/g, '_');
    const docxBuf = generateDocxFromQuiz(quiz);
    fs.writeFileSync(path.join(EXPORTS_DIR, `${safeId}.docx`), docxBuf);
  }

  fs.writeFileSync(path.join(PUBLIC_DIR, '.nojekyll'), '', 'utf8');
  console.log(`Built static assets for ${quizzes.length} quizzes in ${PUBLIC_DIR}`);
}

if (require.main === module) {
  buildStatic();
}

module.exports = { buildStatic };
