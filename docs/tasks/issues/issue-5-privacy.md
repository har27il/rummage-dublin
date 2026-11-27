**Goal:** Draft a plain-English privacy notice and the consent tick-box wording for Visitors.
- **What we save:** anonymous quiz answers, Vibe, Cop or Drop swipes, product clicks, a timestamp and a random session id.
- **What we never save:** name, email, IP address or user agent.
- Ireland's digital age of consent is 16, so nothing is saved until the Visitor ticks "I'm 16 or older".

**Effort:** Write `docs/privacy.md`, 300 words at most, plus the exact consent line. Add a short note on what would change if we later collect emails. This isn't legal advice, so flag anything that needs a lawyer.

**Verify:** A PR into `mvp` that Harshil can read in one minute.

---
**Rules for this repo:** Read `GLOSSARY.md` first and use its words. Branch off `mvp` (there is no `main` on GitHub yet) and open a PR into `mvp`. Do not deploy, create accounts or add outside services, because Harshil approves those. Do not edit `index.html`, `styles.css`, `app.js`, `server.js` or `tests/`, since Codex is building them right now in task #1.
