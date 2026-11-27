# Task 03: brain-rot quiz v2 plus laptop layout (owner: Codex). URGENT, 4 minutes

**Goal 1:** Replace the 7 quiz questions in `app.js` with exactly these 5, keeping the emojis. The arrow shows the Vibe point each answer adds; Q2 sets the budget.

1. "Be honest. Are you unemployed?"
   - "Unemployed and thriving 💅" → grunge
   - "Student. Broke. Delulu." → y2k
   - "I resell on Vinted, I'm basically a CEO" → streetwear
   - "Employed. Quietly judging everyone" → oldmoney
2. "What's your budget? Are you cheap?"
   - "€20. I'm literally cheap 🧍" → budget 20
   - "€50. Mid-range menace" → budget 50
   - "Money isn't real. I have aura" → no budget cap
3. "Your screen time last week was…"
   - "9 hours a day. Doom scrolling is cardio" → grunge
   - "6-7 hours 🤷 (6-7!!)" → y2k
   - "I don't check. I AM the algorithm" → streetwear
   - "2 hours. I touch grass, unc" → oldmoney
4. "Pick your last crash-out:"
   - "Missed the last Luas home" → grunge
   - "Someone wore my fit first 😤" → y2k
   - "WiFi died mid-game" → streetwear
   - "Barista spelt my name wrong. Again." → oldmoney
5. "Your aura right now is:"
   - "-1000. Villain arc loading" → grunge
   - "+1000. Main character, obviously" → y2k
   - "Locked in. Fresh drip only" → streetwear
   - "Quiet luxury. Unbothered" → oldmoney

Update the landing copy that says "7" to say "5" (in `index.html` and `landing.html`).

**Goal 2:** Make the quiz look great in a laptop browser at 1440x900.
- Centre each screen with a max-width of about 720px, larger type and big clickable answer buttons in a 2-column grid.
- Picks grid: 4 columns. Shops: 3 columns.
- Keep phone width working.

**Effort:** Edit only `app.js`, `styles.css`, `index.html` and `landing.html`. Keep the `saveEvent` and consent logic exactly as it is. Commit on `mvp` and don't push.

**Verify:** `node --test` passes. Then run `hc send t2y "quiz v2 done"`.
