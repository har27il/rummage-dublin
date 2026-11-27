const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const MAX_BODY_BYTES = 5 * 1024;
const EVENT_TYPES = new Set(['quiz_answer', 'vibe', 'swipe', 'click']);
const MIME_TYPES = { '.css': 'text/css; charset=utf-8', '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8' };

function validEvent(event) {
  if (!event || typeof event !== 'object' || Array.isArray(event) || event.consent !== true || !EVENT_TYPES.has(event.type)) return false;
  if (typeof event.sessionId !== 'string' || event.sessionId.length < 1 || event.sessionId.length > 100) return false;
  if (typeof event.timestamp !== 'string' || Number.isNaN(Date.parse(event.timestamp))) return false;
  const required = { quiz_answer: ['sessionId', 'type', 'answer', 'timestamp', 'consent'], vibe: ['sessionId', 'type', 'vibe', 'timestamp', 'consent'], swipe: ['sessionId', 'type', 'productId', 'decision', 'timestamp', 'consent'], click: ['sessionId', 'type', 'productId', 'timestamp', 'consent'] }[event.type];
  if (Object.keys(event).length !== required.length || !required.every((key) => Object.hasOwn(event, key))) return false;
  const value = event.answer || event.vibe || event.productId;
  if (typeof value !== 'string' || value.length === 0 || value.length > 500) return false;
  return event.type !== 'swipe' || event.decision === 'cop' || event.decision === 'drop';
}

function send(response, status, body, type = 'text/plain; charset=utf-8') {
  response.writeHead(status, { 'Content-Type': type, 'X-Content-Type-Options': 'nosniff' });
  response.end(body);
}

function createServer({ rootDir = __dirname, responseFile = path.join(__dirname, 'data', 'responses.jsonl') } = {}) {
  const root = path.resolve(rootDir);
  return http.createServer((request, response) => {
    const rawPath = request.url.split('?')[0];
    let pathname;
    try { pathname = decodeURIComponent(rawPath); } catch { return send(response, 404, 'Not found'); }
    if (pathname.includes('..') || pathname.includes('\\')) return send(response, 404, 'Not found');

    if (request.method === 'POST' && pathname === '/api/events') {
      let size = 0;
      const chunks = [];
      request.on('data', (chunk) => {
        size += chunk.length;
        if (size <= MAX_BODY_BYTES) chunks.push(chunk);
      });
      request.on('error', () => send(response, 400, 'Bad request'));
      request.on('end', () => {
        if (size > MAX_BODY_BYTES) return send(response, 400, 'Bad request');
        let event;
        try { event = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch { return send(response, 400, 'Bad request'); }
        if (!validEvent(event)) return send(response, 400, 'Bad request');
        fs.appendFile(responseFile, `${JSON.stringify(event)}\n`, { encoding: 'utf8' }, (error) => {
          if (error) return send(response, 500, 'Could not save event');
          send(response, 201, 'Saved');
        });
      });
      return;
    }

    if (request.method !== 'GET' && request.method !== 'HEAD') return send(response, 404, 'Not found');
    const relative = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
    if (relative === 'data/responses.jsonl') return send(response, 404, 'Not found');
    const file = path.resolve(root, relative);
    if (!file.startsWith(`${root}${path.sep}`)) return send(response, 404, 'Not found');
    fs.readFile(file, (error, contents) => {
      if (error || !fs.statSync(file, { throwIfNoEntry: false })?.isFile()) return send(response, 404, 'Not found');
      response.writeHead(200, { 'Content-Type': MIME_TYPES[path.extname(file)] || 'application/octet-stream', 'X-Content-Type-Options': 'nosniff' });
      response.end(request.method === 'HEAD' ? undefined : contents);
    });
  });
}

if (require.main === module) createServer().listen(3000, '127.0.0.1', () => console.log('Rummage Dublin at http://127.0.0.1:3000'));

module.exports = { createServer, validEvent };
