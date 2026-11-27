**Goal:** Propose how Rummage Dublin goes online and where anonymous Visitor events get stored, so Harshil can approve one option. Right now the site saves events through one function, `saveEvent(event)` in `app.js`, to a local `POST /api/events` endpoint in `server.js`, which appends to `data/responses.jsonl`. See `docs/tasks/01-mvp-site.md` for the full spec.

**Effort:** Write `docs/proposals/hosting-and-data.md`, one page at most:
- Give at most 2 options (for example, a static host plus a serverless function plus an EU-region database).
- For each, cover cost, GDPR fit (EU storage, no IP or user agent stored, 16+ consent gate) and the exact code change (only `saveEvent` and the endpoint).
- Recommend one.
- Proposal only: do not deploy or sign up for anything.

**Verify:** A PR into `mvp` that touches only that file, names the exact code change, and gives a one-command rollback.

---
**Rules for this repo:** Read `GLOSSARY.md` first and use its words. Branch off `mvp` (there is no `main` on GitHub yet) and open a PR into `mvp`. Do not deploy, create accounts or add outside services, because Harshil approves those. Do not edit `index.html`, `styles.css`, `app.js`, `server.js` or `tests/`, since Codex is building them right now in task #1.
