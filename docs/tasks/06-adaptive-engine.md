# Task 06: adaptive question engine (owner: Codex #2). Create new files only

**Goal:** Write `adaptive.js`, a question engine that "reacts" to the Visitor like a live agent with no AI service.
- It's a plain browser script that sets `window.Adaptive`, and also does `if (typeof module !== 'undefined') module.exports = Adaptive;` so tests can load it.
- **No changes to `app.js` or any other existing file.** Another Codex is editing `app.js` right now.

API:
- `Adaptive.nextQuestion(history)` takes `history`, an array of `{ question, value }` (value is a Vibe such as `grunge`, `y2k`, `streetwear` or `oldmoney`, or a budget such as `budget20`, `budget50` or `budget∞`). It returns `[questionText, [[label, value], ...]]`, or `null` once 5 questions have been asked.
  - Q1: a random level-1 question.
  - Q2: always the budget question, exactly as below.
  - Q3 to Q5: escalate (Q3 is level 2, Q4 and Q5 are level 3, the most unhinged). Prefer a question whose answers best split the current top 2 Vibes. Never repeat a question.
- `Adaptive.roast(label, value, history)` returns a short roast or reaction (12 words or fewer) to the answer just given. Sometimes call back to an earlier answer, for example "Unemployed AND spice bag at 2am? Respect." Keep 3 or more lines per Vibe and per budget.

Budget question, unchanged: `["What's your budget? Are you cheap?", [["€20. I'm literally cheap 🧍","budget20"],["€50. Mid-range menace","budget50"],["Money isn't real. I have aura","budget∞"]]]`

Pool: reuse the 13 questions in `docs/tasks/05-question-pool.md`. Treat the first 4 as level 1 and the Irish ones as level 2, then add **8 new level-3 questions** that are Irish, Gen Z and unhinged, each with 4 answers (one per Vibe). Topic ideas:
- the Debs
- a Penneys haul
- a GAA club disco
- a Leaving Cert breakdown
- an Aldi middle aisle
- someone's cousin's 21st
- a Supermac's order
- the Irish weather app

Avoid mental health, sexuality, religion, politics, alcohol for minors and slurs.

**Effort:** Create only `adaptive.js` and `tests/adaptive.test.js` (using `node:test`). Do not commit, because the main session commits for you.

**Verify:** `node --test` passes. The new tests check:
- 5 questions, then `null`.
- The budget question is always 2nd and appears only once.
- No repeats across 50 random runs.
- After 2 `grunge` answers, Q3 and later are level 2 or 3.
- `roast` always returns a non-empty string of 12 words or fewer.

When done, write `docs/reports/codex-adaptive.md` with the test output.
