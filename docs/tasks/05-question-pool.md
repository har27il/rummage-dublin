# Task 05: random Irish Gen Z question pool (owner: Codex). URGENT, 3 minutes

**Goal:** Every visit gets a different quiz. Always ask 5 questions: the budget question in position 2 (it sets the budget filter), plus 4 questions picked at random from the pool below, shuffled with `Math.random`. Keep the "Question X / 5" counter, the Vibe scoring, `saveEvent` and consent exactly as they are. In `quiz_answer` events, send the question text along with the answer.

Budget question, always included and unchanged: "What's your budget? Are you cheap?"
- "€20. I'm literally cheap 🧍" → budget 20
- "€50. Mid-range menace" → budget 50
- "Money isn't real. I have aura" → no cap

Pool. Answers are listed in this order: grunge / y2k / streetwear / oldmoney.
1. "Be honest. Are you unemployed?": Unemployed and thriving 💀 / Student. Broke. Delulu. / I resell on Vinted, I'm basically a CEO / Employed. Quietly judging everyone
2. "Your screen time last week was…": 9 hours a day. Doom scrolling is cardio / 6-7 hours 🤷 (6-7!!) / I don't check. I AM the algorithm / 2 hours. I touch grass, unc
3. "Pick your last crash-out:": Missed the last Luas home / Someone wore my fit first 😤 / WiFi died mid-game / Barista spelt my name wrong. Again.
4. "Your aura right now is:": -1000. Villain arc loading / +1000. Main character, obviously / Locked in. Fresh drip only / Quiet luxury. Unbothered
5. "Spice bag or chicken fillet roll?": Spice bag at 2am, no regrets / Both. I'm delulu and hungry / Chicken fillet roll, Centra royalty / Brunch board in Ranelagh, actually
6. "It's lashing rain (again). Your move?": Docs on, puddles fear me / Fluffy pink coat. Ruined. Worth it / Puffer jacket, hood up, locked in / Waxed jacket and a flask of tea ☕
7. "The Luas is late. You:": Walk. Villain arc. / Film a TikTok rant about it / Lime scooter, no cap / Taxi. Obviously.
8. "Pick your Irish mammy phrase:": "Wear a coat, you'll get your death" / "Is THAT what you're wearing out?" / "There's food at home" / "Don't be getting notions"
9. "Your Irish dancing era:": Quit after one feis. Rebel. / Riverdance in my bedroom, iconic / Only at weddings after 11pm / Watched from the balcony, as one does
10. "Tayto or King?": King. I'm a rebel / Whatever's pink for the aesthetic / Whatever the Spar has, I'm not picky / Tayto cheese and onion. It's heritage 🇮🇪
11. "Your county GAA jersey is…": Vintage, faded, 1990s / Cropped and styled with a mini skirt / Worn with Air Forces daily / Framed. On the wall.
12. "Pick a Dublin side quest:": Gig at Whelan's / Grafton Street photo dump 📸 / Sneaker hunt on Drury Street / Afternoon tea at the Shelbourne
13. "Someone says 'it's grand'. They mean:": It is absolutely not grand / Slay, actually / Chill, no stress / A strongly worded email is coming

Also update the landing page's "5 unhinged questions" section to say the questions change every visit.

**Effort:** Edit only `app.js`, plus one line in `landing.html`. Do not change `server.js` validation. If adding the question text to `quiz_answer` events gets rejected by validation, leave the event shape unchanged. Commit on `mvp`.

**Verify:** `node --test` passes. Then run `hc send t2y "pool done"`.
