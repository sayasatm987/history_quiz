'use strict';

const zlib = require('node:zlib');

const MAX_DOCX_XML_BYTES = 20 * 1024 * 1024;

/**
 * Extract raw XML file from a PKZIP (.docx) Buffer using Central Directory.
 */
function extractZipEntry(buffer, targetName) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 22) {
    throw new Error('Invalid .docx archive.');
  }
  // Locate End of Central Directory (EOCD) signature 0x06054b50
  let eocdOffset = -1;
  const minOffset = Math.max(0, buffer.length - 65557);
  for (let i = buffer.length - 22; i >= minOffset; i--) {
    if (buffer.readUInt32LE(i) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }
  if (eocdOffset === -1) {
    throw new Error('Invalid .docx archive: ZIP End of Central Directory not found.');
  }

  const cdEntries = buffer.readUInt16LE(eocdOffset + 10);
  const cdOffset = buffer.readUInt32LE(eocdOffset + 16);

  let ptr = cdOffset;
  for (let i = 0; i < cdEntries && ptr + 46 <= buffer.length; i++) {
    if (buffer.readUInt32LE(ptr) !== 0x02014b50) break;
    const compressionMethod = buffer.readUInt16LE(ptr + 10);
    const compressedSize = buffer.readUInt32LE(ptr + 20);
    const fileNameLen = buffer.readUInt16LE(ptr + 28);
    const extraLen = buffer.readUInt16LE(ptr + 30);
    const commentLen = buffer.readUInt16LE(ptr + 32);
    const localHeaderOffset = buffer.readUInt32LE(ptr + 42);

    if (ptr + 46 + fileNameLen + extraLen + commentLen > buffer.length) break;

    const fileName = buffer.subarray(ptr + 46, ptr + 46 + fileNameLen).toString('utf8');
    if (fileName === targetName) {
      if (localHeaderOffset + 30 > buffer.length || buffer.readUInt32LE(localHeaderOffset) !== 0x04034b50) {
        throw new Error('Corrupt .docx local file header.');
      }
      const localNameLen = buffer.readUInt16LE(localHeaderOffset + 26);
      const localExtraLen = buffer.readUInt16LE(localHeaderOffset + 28);
      const dataStart = localHeaderOffset + 30 + localNameLen + localExtraLen;
      if (compressedSize > MAX_DOCX_XML_BYTES || dataStart + compressedSize > buffer.length) {
        throw new Error('Corrupt or oversized .docx entry.');
      }
      const slice = buffer.subarray(dataStart, dataStart + compressedSize);

      if (compressionMethod === 0) {
        return slice.toString('utf8');
      }
      if (compressionMethod === 8) {
        return zlib.inflateRawSync(slice, { maxOutputLength: MAX_DOCX_XML_BYTES }).toString('utf8');
      }
      throw new Error(`Unsupported .docx compression method: ${compressionMethod}`);
    }

    ptr += 46 + fileNameLen + extraLen + commentLen;
  }

  throw new Error(`Entry "${targetName}" not found inside .docx file.`);
}

function decodeXmlEntities(str) {
  return str
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

/**
 * Convert word/document.xml into normalized logical lines, preserving checkmarks
 * and handling <w:br/> line breaks and inline concatenated options.
 */
function extractLinesFromDocxXml(xml) {
  const rawLines = [];
  const pRegex = /<(?:\w+:)?p(?:\s[^>]*)?>([\s\S]*?)<\/(?:\w+:)?p>/g;
  let pMatch;

  while ((pMatch = pRegex.exec(xml)) !== null) {
    const pBody = pMatch[1];
    let text = '';

    // Tokenize line breaks, tabs, symbols, and text nodes in document order
    const tokRegex = /<(?:\w+:)?(br|cr)\b[^>]*\/?>|<(?:\w+:)?tab\b[^>]*\/?>|<(?:\w+:)?sym\b([^>]*)\/?>|<(?:\w+:)?t(?:\s[^>]*)?>([\s\S]*?)<\/(?:\w+:)?t>/g;
    let tok;
    while ((tok = tokRegex.exec(pBody)) !== null) {
      if (tok[1]) {
        text += '\n';
      } else if (tok[0].includes(':tab') || tok[0].startsWith('<tab')) {
        text += ' ';
      } else if (tok[2] !== undefined) {
        const symAttrs = tok[2];
        if (/F0FC|2713|2714|00FC|F0FE/i.test(symAttrs)) {
          text += '✓ ';
        }
      } else if (tok[3] !== undefined) {
        text += decodeXmlEntities(tok[3]);
      }
    }

    for (const sub of text.split(/\r?\n/)) {
      const cleaned = sub.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
      if (cleaned) rawLines.push(cleaned);
    }
  }

  // Expand inline concatenated options such as: "...речь?✓ 1. Сауран2. Сайрам3. Туркестан4. Сыгнак5. Отрар."
  const expanded = [];
  for (const line of rawLines) {
    if (/[?»:][\s]*[✓✔]\s*1[\.\)]/.test(line)) {
      const splitQ = line.replace(/([?»:!])\s*([✓✔]\s*1[\.\)])/, '$1\n$2');
      const parts = splitQ.split('\n');
      expanded.push(parts[0].trim());
      const rest = parts.slice(1).join(' ');
      // Split options 2., 3., 4., 5., 6. glued without spaces after words
      const optSplit = rest.replace(/([^\d\s])\s*([✓✔]?\s*[2-6][\.\)]\s+)/g, '$1\n$2');
      for (const o of optSplit.split('\n')) {
        if (o.trim()) expanded.push(o.trim());
      }
    } else {
      expanded.push(line);
    }
  }

  return expanded;
}

const CHECK_CHARS = /[✓✔☑✅]/;

function parseOptionMarker(line) {
  // Repair macro-mangled dates with or without checkmarks like "1841 г✓ 1. В ;" or "1853 г3. В ;"
  const swappedPrep = /^(\d{1,4}\s*г\.?)\s*([✓✔☑✅])?\s*([1-8])[\.\)]\s*([ВвСсКкПоОтУуИзНа]+)\s*;?\s*(.*)$/u.exec(line);
  if (swappedPrep) {
    const tail = swappedPrep[5] ? ` ${swappedPrep[5]}` : '';
    return {
      optIndex: parseInt(swappedPrep[3], 10),
      isCorrect: Boolean(swappedPrep[2]),
      text: `${swappedPrep[4]} ${swappedPrep[1]}${tail}`.replace(/\s+/g, ' ').replace(/[;.]$/, '').trim()
    };
  }

  // Repair macro-mangled dates like "55 г✓ 1. . до н.э.", "940 г✓ 1. .", or "60 г4. . до н.э."
  const midDate = /^(\d{1,4}\s*(?:г|в|тыс)\.?)\s*([✓✔☑✅])?\s*([1-8])[\.\)]\s*(.*)$/u.exec(line);
  if (midDate) {
    const merged = `${midDate[1]}${midDate[4] ? ' ' + midDate[4] : ''}`
      .replace(/\s+\./g, '.')
      .replace(/\.\./g, '.')
      .replace(/\s+/g, ' ')
      .trim();
    return {
      optIndex: parseInt(midDate[3], 10),
      isCorrect: Boolean(midDate[2]),
      text: merged.replace(/[;.]$/, '').trim() || merged
    };
  }

  // Repair generic mid-line checkmark
  if (CHECK_CHARS.test(line) && !/^[✓✔☑✅]/.test(line)) {
    const midMatch = /^(.*?)\s*[✓✔☑✅]\s*(\d+)[\.\)]\s*(.*)$/u.exec(line);
    if (midMatch) {
      const merged = `${midMatch[1]}${midMatch[3]}`.replace(/\s+\./g, '.').replace(/\.\./g, '.').replace(/\s+/g, ' ').trim();
      return {
        optIndex: parseInt(midMatch[2], 10),
        isCorrect: true,
        text: merged.replace(/[;.]$/, '').trim() || merged
      };
    }
  }

  // Leftover Platonus "<variant> text" or "variant> text"
  const variantTag = /^<?variant>\s*(.+)$/i.exec(line);
  if (variantTag) {
    return {
      optIndex: -1, // sequential wildcard option
      isCorrect: CHECK_CHARS.test(variantTag[1]),
      text: variantTag[1].replace(/[✓✔☑✅]/g, '').replace(/\s*;\s*$/, '').trim()
    };
  }

  // Standard numbered or lettered option: "[✓] 1. text" or "1) text" or "[✓] А) text" or "+ 1. text"
  const std = /^([✓✔☑✅+*])?\s*(?:(\d{1,2})|([A-Fa-fА-Еа-е]))[\.\)]\s*([✓✔☑✅])?\s*(.+)$/u.exec(line);
  if (!std) return null;

  const hasCheck = Boolean(std[1] || std[4]) || CHECK_CHARS.test(std[5]);
  let optIndex = 0;
  if (std[2]) {
    optIndex = parseInt(std[2], 10);
  } else if (std[3]) {
    const ch = std[3].toUpperCase();
    const lat = 'ABCDEF'.indexOf(ch);
    const cyr = 'АБВГДЕ'.indexOf(ch);
    optIndex = (lat >= 0 ? lat : cyr) + 1;
  }

  const cleanText = std[5]
    .replace(/[✓✔☑✅]/g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*;\s*$/, '')
    .trim();

  return {
    optIndex,
    isCorrect: hasCheck,
    text: cleanText
  };
}

function isOptionOne(line) {
  const m = parseOptionMarker(line);
  return Boolean(m && m.optIndex === 1);
}

function isOptionTwo(line) {
  const m = parseOptionMarker(line);
  return Boolean(m && m.optIndex === 2);
}

/**
 * Parse normalized lines (from .docx or plain text) into structured quiz data.
 */
function parseQuizLines(lines) {
  let detectedTitle = '';
  const questions = [];
  let pendingLines = [];
  let i = 0;

  // True when lines[idx] is Option 1 immediately followed by Option 2 (allowing an optional <variant> line before Option 1)
  const startsOptionsAt = (idx) => {
    if (idx + 1 < lines.length && isOptionOne(lines[idx]) && isOptionTwo(lines[idx + 1])) return 0;
    if (idx + 2 < lines.length && /^<?variant>/i.test(lines[idx]) && isOptionOne(lines[idx + 1]) && isOptionTwo(lines[idx + 2])) return 0;
    return -1;
  };

  while (i < lines.length) {
    if (startsOptionsAt(i + 1) === 0 && !CHECK_CHARS.test(lines[i])) {
      let currentLine = lines[i];
      // Repair mangled prefix date on question header like "1857 г355. На какой ... в 1847-.г."
      const prefixYearQ = /^(\d{3,4}\s*г\.?)\s*(\d{1,4})[\.\)]\s*(.+)$/u.exec(currentLine);
      if (prefixYearQ) {
        const yr = prefixYearQ[1].trim();
        const body = prefixYearQ[3].includes('-.')
          ? prefixYearQ[3].replace(/-\s*\./, `-${yr}.`)
          : `${prefixYearQ[3]} (${yr})`;
        currentLine = `${prefixYearQ[2]}. ${body}`;
      }

      if (questions.length === 0 && pendingLines.length > 0 && /^\s*1[\.\)]\s+/.test(currentLine)) {
        detectedTitle = pendingLines[0].replace(/\s*[—–-]\s*всего вопросов.*$/i, '').trim();
        pendingLines = [];
      } else if (/^\s*\d{1,4}[\.\)]\s+/.test(currentLine)) {
        pendingLines = [];
      }

      const stemLines = [...pendingLines, currentLine];
      pendingLines = [];

      const rawStem = stemLines.join(' ').replace(/\s+/g, ' ').trim();
      const numMatch = /^(\d{1,4})[\.\)]\s*(.+)$/.exec(rawStem);
      const originalNumber = numMatch ? parseInt(numMatch[1], 10) : questions.length + 1;
      const questionText = (numMatch ? numMatch[2] : rawStem).trim();

      i += 1; // Advance to Option 1 (or <variant>)
      const options = [];
      let expectedOpt = 1;

      while (i < lines.length) {
        if (options.length >= 2 && !CHECK_CHARS.test(lines[i]) && startsOptionsAt(i + 1) === 0) {
          break;
        }

        const parsedOpt = parseOptionMarker(lines[i]);
        if (parsedOpt && parsedOpt.optIndex === -1 && options.length < 8) {
          options.push({
            text: parsedOpt.text,
            isCorrect: parsedOpt.isCorrect
          });
          i++;
        } else if (parsedOpt && parsedOpt.optIndex === expectedOpt && expectedOpt <= 8) {
          options.push({
            text: parsedOpt.text,
            isCorrect: parsedOpt.isCorrect
          });
          expectedOpt++;
          i++;
        } else if (
          options.length > 0 &&
          !parsedOpt &&
          startsOptionsAt(i + 1) === -1 &&
          !/^\d{1,4}[\.\)]\s+/.test(lines[i])
        ) {
          if (startsOptionsAt(i + 2) === 0) {
            break;
          }
          options[options.length - 1].text = `${options[options.length - 1].text} ${lines[i]}`.replace(/\s*;\s*$/, '').trim();
          i++;
        } else {
          break;
        }
      }

      if (questionText && options.length >= 2) {
        if (!options.some((o) => o.isCorrect)) {
          options[0].isCorrect = true;
        }
        questions.push({
          id: `q-${questions.length + 1}`,
          number: originalNumber,
          question: questionText,
          options
        });
      }
      continue;
    }

    pendingLines.push(lines[i]);
    i++;
  }

  if (!detectedTitle && questions.length === 0 && pendingLines.length > 0) {
    detectedTitle = pendingLines[0];
  }

  return {
    title: detectedTitle,
    questions
  };
}

function parseDocxBuffer(buffer) {
  const xml = extractZipEntry(buffer, 'word/document.xml');
  const lines = extractLinesFromDocxXml(xml);
  return parseQuizLines(lines);
}

function parsePlainTextQuiz(text) {
  const lines = String(text || '')
    .split(/\r?\n/)
    .map((l) => l.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim())
    .filter(Boolean);
  return parseQuizLines(lines);
}

module.exports = {
  parseDocxBuffer,
  parsePlainTextQuiz,
  extractLinesFromDocxXml
};
