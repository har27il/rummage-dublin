# Task 01: Rummage Dublin MVP site (owner: Codex)

**Goal:** Build "Rummage Dublin", a phone-first website that shows Gen Z Visitors products from Dublin vintage Shops and sends them to each Shop's own site. Work in this folder, on git branch `mvp`. Read `GLOSSARY.md` and use its words.

Flow, all on one page:
1. **Landing** → "Find your Vibe" button.
2. **Quiz:** 7 multiple-choice questions in an unhinged Gen Z tone. Examples: "Do you doom scroll?", "Job status: employed / unemployed but aura farming / student", "Brain rot level: mild / 6-7 / terminal". One question must be budget: "€20, I'm broke" / "€50" / "money isn't real" (no limit). Each answer adds points to one Vibe: `grunge`, `y2k`, `oldmoney` or `streetwear`. Keep every question about taste, budget, habits or vibe. Nothing about mental health, sexuality, religion, politics or health.
3. **Vibe result:** a story-sized (9:16) shareable card, e.g. "Certified Grunge Goblin". Add a "Download" button (canvas to PNG) and a "Share" button using the Web Share API when available.
4. **Cop or Drop:** swipe (touch drag plus buttons) through products of that Vibe within budget. If fewer than 6 match, fill with other Vibes.
5. **Your picks:** a grid of copped products. Each card shows photo, title, €price and Shop name, and opens the product `url` in a new tab (`rel="noopener"`).
6. **Shops:** a card for each Shop with name, address, hours, map link, Instagram and website.

Data: read `data/products.json` (`[{id, shopId, title, price, currency, image, url, vibe}]`) and `data/shops.json` (`[{id, name, address, hours, mapUrl, instagram, website}]`). **Never edit anything in `data/`**: the main session fills those files while you work, so handle any number of items.

Consent and saving:
- Before saving anything, show a tick-box: "I'm 16 or older and OK with my anonymous answers being saved." Unticked means nothing is sent.
- Save only anonymous events through one function, `saveEvent(event)`, so the backend can be swapped later.
- An event holds: a random session id (`crypto.randomUUID()`, kept in sessionStorage only), the event type (`quiz_answer`, `vibe`, `swipe` or `click`), the answer, Vibe or product id, and a timestamp.
- Never save a name, email, IP address or user agent.

`server.js`:
- Node built-ins only (no npm dependencies); `npm start` runs it. Listen on `127.0.0.1:3000`.
- Serve the static files. Never serve anything outside this folder, never serve `data/responses.jsonl`, and block `..` path tricks.
- `POST /api/events`: reject bodies over 5 KB and any field or type that isn't allowed, and require `consent: true`. On success, append one JSON line to `data/responses.jsonl`. Otherwise return 400 and write nothing.

Look: loud colours, sticker style, mobile-first, works at 375px width. No frameworks and no build step. Google Fonts is the only outside resource allowed.

**Effort:** Keep it small: `index.html`, `styles.css`, `app.js`, `server.js`, `package.json`, `tests/server.test.js`. Commit on `mvp` at logical checkpoints, with plain messages and no co-author trailers. Do not push, and do not touch `data/`, `GLOSSARY.md` or `docs/tasks/`.

**Verify:**
- `node --check server.js` and `node --check app.js` pass.
- `node --test` passes. `tests/server.test.js` starts the server and checks these:
  - `GET /` returns 200.
  - A valid event with `consent: true` appends exactly one line.
  - `consent: false` returns 400 and appends nothing.
  - Unknown fields and a body over 5 KB return 400.
  - `GET /data/responses.jsonl` returns 404.
  - A `..` path returns 404.
- Paste the real test output in your report.

You are a worker for t2y. Skip any vault routine or handoff. When done or stuck, write your report (what you built, the commands you ran with their output, anything unfinished) to `docs/reports/codex-mvp.md`, then send only that path with: `hc send t2y "docs/reports/codex-mvp.md"`
