'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '127.0.0.1';
const PUBLIC_DIR = path.join(__dirname, 'public');
const PUBLIC_ROOT = fs.realpathSync(PUBLIC_DIR);

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function safeDecodeParam(val) {
  try {
    return decodeURIComponent(val);
  } catch (_) {
    throw new HttpError(400, 'Malformed URL parameter.');
  }
}

const CSP_POLICY = [
  "default-src 'self'",
  "script-src 'self'",
  "worker-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'"
].join('; ');

function setSecurityHeaders(res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('Content-Security-Policy', CSP_POLICY);
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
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

const server = http.createServer((req, res) => {
  setSecurityHeaders(res);
  try {
    const urlObj = new URL(req.url || '/', 'http://localhost');
    const pathname = urlObj.pathname;

    if (pathname.startsWith('/api/')) {
      return sendJson(res, 404, { error: 'Not found.' });
    }

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { Allow: 'GET, HEAD' });
      return res.end('Method Not Allowed');
    }

    if (pathname.includes('\0')) {
      res.writeHead(400);
      return res.end('Bad Request');
    }

    const decodedPath = safeDecodeParam(pathname);
    let candidate = decodedPath === '/'
      ? path.join(PUBLIC_ROOT, 'index.html')
      : path.resolve(PUBLIC_ROOT, '.' + decodedPath);

    const rel = path.relative(PUBLIC_ROOT, candidate);
    if (rel.startsWith('..') || path.isAbsolute(rel)) {
      res.writeHead(403);
      return res.end('Forbidden');
    }

    if (!fs.existsSync(candidate) || fs.statSync(candidate).isDirectory()) {
      candidate = path.join(PUBLIC_ROOT, 'index.html');
    }

    if (!fs.existsSync(candidate)) {
      res.writeHead(404);
      return res.end('Not found');
    }

    const realPath = fs.realpathSync(candidate);
    const realRel = path.relative(PUBLIC_ROOT, realPath);
    if (realRel.startsWith('..') || path.isAbsolute(realRel)) {
      res.writeHead(403);
      return res.end('Forbidden');
    }

    const ext = path.extname(realPath).toLowerCase();
    const isNoCache = ext === '.html' || path.basename(realPath) === 'sw.js';
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': isNoCache ? 'no-cache' : 'public, max-age=300'
    });

    if (req.method === 'HEAD') {
      return res.end();
    }

    const stream = fs.createReadStream(realPath);
    stream.on('error', () => {
      if (!res.headersSent) {
        res.writeHead(500);
        res.end('Internal server error');
      } else {
        res.destroy();
      }
    });
    stream.pipe(res);
  } catch (err) {
    if (res.headersSent) {
      res.destroy();
      return;
    }
    if (err instanceof HttpError) {
      return sendJson(res, err.status, { error: err.message });
    }
    console.error(err);
    return sendJson(res, 500, { error: 'Internal server error.' });
  }
});

server.headersTimeout = 15000;
server.requestTimeout = 15000;
server.keepAliveTimeout = 5000;

if (require.main === module) {
  server.listen(PORT, HOST, () => {
    console.log(`QUIZWERK static server listening on http://${HOST}:${PORT}`);
  });
}

module.exports = { server };
