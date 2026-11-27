const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const http = require('node:http');
const { createServer } = require('../server');

let server, baseUrl, responseFile, tempDir;
test.before(async () => {
  tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'rummage-test-'));
  responseFile = path.join(tempDir, 'responses.jsonl');
  server = createServer({ rootDir: path.join(__dirname, '..'), responseFile });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});
test.after(async () => { await new Promise((resolve) => server.close(resolve)); fs.rmSync(tempDir, { recursive: true, force: true }); });

const event = { sessionId: 'test-session', type: 'quiz_answer', answer: 'yes', timestamp: '2026-01-01T00:00:00.000Z', consent: true };
function rawGet(pathname) {
  return new Promise((resolve, reject) => {
    const request = http.request(baseUrl, { path: pathname }, (response) => { response.resume(); response.on('end', () => resolve(response.statusCode)); });
    request.on('error', reject); request.end();
  });
}
test('serves the landing page', async () => { assert.equal((await fetch(`${baseUrl}/`)).status, 200); });
test('appends one valid consented event', async () => {
  const response = await fetch(`${baseUrl}/api/events`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(event) });
  assert.equal(response.status, 201);
  assert.equal(fs.readFileSync(responseFile, 'utf8').trim().split('\n').length, 1);
});
test('saves a cop decision and rejects an unknown swipe decision', async () => {
  const swipe = { sessionId: 'swipe-session', type: 'swipe', productId: 'product-1', decision: 'cop', timestamp: '2026-01-01T00:00:00.000Z', consent: true };
  let response = await fetch(`${baseUrl}/api/events`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(swipe) });
  assert.equal(response.status, 201);
  assert.equal(JSON.parse(fs.readFileSync(responseFile, 'utf8').trim().split('\n').at(-1)).decision, 'cop');
  response = await fetch(`${baseUrl}/api/events`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...swipe, decision: 'maybe' }) });
  assert.equal(response.status, 400);
});
test('rejects missing consent without appending', async () => {
  const before = fs.readFileSync(responseFile, 'utf8');
  const response = await fetch(`${baseUrl}/api/events`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...event, consent: false }) });
  assert.equal(response.status, 400); assert.equal(fs.readFileSync(responseFile, 'utf8'), before);
});
test('rejects unknown fields and oversized bodies', async () => {
  let response = await fetch(`${baseUrl}/api/events`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...event, nope: true }) });
  assert.equal(response.status, 400);
  response = await fetch(`${baseUrl}/api/events`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: 'x'.repeat(5121) });
  assert.equal(response.status, 400);
});
test('hides event data and traversal paths', async () => {
  assert.equal((await fetch(`${baseUrl}/data/responses.jsonl`)).status, 404);
  assert.equal(await rawGet('/%2e%2e/server.js'), 404);
});
