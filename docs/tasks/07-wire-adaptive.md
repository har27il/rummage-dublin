# Task 07: wire in the adaptive engine plus secondhand fallback (owner: Codex #1, t2z)

Start only after your QA-fix commit. Another Codex is writing `adaptive.js` and `tests/adaptive.test.js`. Wait until both exist and `node --test` passes, by checking every 20 seconds.

**Goal:**
1. **Load the engine:** add `<script src="adaptive.js"></script>` before `app.js` in `index.html`.
2. **Use it for questions:** replace the fixed or random question list with `Adaptive.nextQuestion(history)`, where history is `[{question, value}]`. It returns `null` once 5 have been asked, which finishes the quiz.
   - Keep the "Question X / 5" counter, consent, `saveEvent` (`quiz_answer`) and the Vibe scoring, including the random tie-break you just added.
3. **Roast after each answer:** show `Adaptive.roast(label, value, history)` as a sticker toast for about 1.2s, in big type with a slight tilt, before the next question appears. Clicks during the toast must not double-answer.
4. **Fallback links on the picks screen:** a "Not feeling it? Keep it secondhand 👇" box with 2 links that open in a new tab (`rel="noopener"`):
   - Vinted: `https://www.vinted.ie/catalog?search_text=<q>`
   - Depop: `https://www.depop.com/search/?q=<q>`

   Set `<q>` by Vibe: grunge → `grunge vintage`, y2k → `y2k`, streetwear → `vintage streetwear`, oldmoney → `vintage cashmere`. URL-encode it.
5. **Landing page:** in `landing.html`, say the quiz "reacts to you live" in the 5-questions section.

**Effort:** Edit `index.html`, `app.js`, `styles.css` and `landing.html` only. Don't touch `adaptive.js` or `data/`. Commit on `mvp` with `adaptive.js` and `tests/adaptive.test.js` included.

**Verify:** `node --test` passes, and everything still fits a 1440x900 screen with no scrolling. Then run `hc send t2y "adaptive wired"`.
