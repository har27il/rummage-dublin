## 2026-11-27 · branch mvp · up to d4851dd
- Built the Rummage Dublin MVP: a Gen Z Vibe quiz, Vibe card, Cop or Drop (records cop or drop), picks, Shop cards, a 16+ consent gate with anonymous event saving to local `data/responses.jsonl`, and a pitch landing page (`landing.html`). Coding by Codex (gpt-5.6-terra) in the herdr tab. Data from 36 HD products across 3 Shops: Siopaella, A Store Is Born, 35 Vintage.
- Verified: `node --test` passes 6/6. The new swipe test failed on the pre-fix code (7956bdd~1) and passes now. A headless Chrome click-through at 390px covered all 6 quiz screens plus the landing page, with 0px sideways overflow and no JS errors. All 36 product images return HTTP 200 and are at least 1000px.
- Skipped at the user's request (time): /code-review, /security-review and the fresh-tab review.

## 2026-11-27 (later) · branch mvp · up to a7aa7f8
- Quiz v2: an adaptive question engine (`adaptive.js`) that escalates through Irish Gen Z questions, with a roast after each answer and the budget question always 2nd. Vibe matching fixes: random tie-break, at least 6 own-Vibe products at every budget with "Stretch pick" items, shuffled order. Added Vinted and Depop secondhand search links, a laptop no-scroll layout, landing page v2, the 8-slide funny deck (`pitch/deck.html`, with v1 kept as `pitch/deck-v1.html`) and a README with photo-free screenshots. Merged the `issues` branch (privacy notice, hosting proposal, 2 Shop importers for review), closing #2–#5.
- Fixed double-encoded €/emoji/∞ text in `adaptive.js` and its test.
- Verified: `node --test` passes 11/11. A headless Chrome QA matrix (4 Vibes × 3 budgets) passed: 6+ own-Vibe items in all 12 combinations, 4 distinct queues per budget, ties spread across Vibes, repeat visits differ, retake resets, no budget cap means none, 0 JS errors. Before the fixes, the same matrix showed 0–3 own-Vibe items at low budgets and identical queues.
- Skipped at the user's request: /code-review and fresh-tab reviews.

## 2026-11-27 (deploy) · branch mvp · 4fd9b50
- Published on GitHub Pages from `mvp`: https://har27il.github.io/rummage-dublin/ (landing.html, pitch/deck.html). Made landing and deck links relative, added .nojekyll, and put live links in the README. Pages is static, so no Visitor data is saved there.
- Verified: all 6 key URLs return 200, and a headless Chrome run of the live quiz (5 questions, then Vibe, Cop or Drop, picks to the Shop site) showed 0 JS errors. Undo with: gh api -X DELETE repos/har27il/rummage-dublin/pages

## 2026-11-28 · branch claude/wizardly-ritchie-jh3flh → mvp
- Fixed mobile headlines splitting mid-word ("RUMMAG / E", "COSPLAYE / R"). `overflow-wrap:anywhere` plus a fixed minimum font size let words break on phones under ~450px. The landing `h1` and the Vibe card title are now sized to their box (Vibe card via container query units), with `overflow-wrap:break-word` kept only as a fallback.
- Verified: at widths 320–520px, the widest word ("RUMMAGE", "STREETWEAR") now fits its box (before: overflowed at every phone width). Screenshots on iPhone SE, iPhone 14 Pro and 1440px desktop look right. `node --test` passes 11/11.

## 2026-11-29 · branch claude/wizardly-ritchie-jh3flh (not yet on mvp)
- New shareable Vibe card: a 1080×1920 canvas with a "starter pack" meme of 4 relatable items with joke labels (first built with real Shop pieces; the user pointed out that repeats Cop or Drop, so products stay there), "this is so me" callouts (toxic trait, Roman Empire, red flag, most likely to; 2 options each), a random aura score and a per-Vibe stat. Share sends the PNG itself (Web Share with files); Save image uses a download link, or the share sheet on iPhone. The PNG is prepared before the tap so Safari allows the share.
- Added an optional, unsaved "Where do you rummage? Menswear / Womenswear / Both" step. Products are tagged menswear (2), womenswear (19) or unisex (15); Cop or Drop only uses matching or unisex pieces, and the starter-pack items change with the section. Renamed Y2K Chaos Angel to Y2K Chaos Agent.
- Phones: screens use 100dvh, and quiz and result screens were tightened to fit without scrolling.
- Verified: `node --test` passes 16/16 (5 new tests for section filtering, queue size, starter pack and callouts). All 12 Vibe × section cards render and export with 0 JS errors. A full quiz run at 375×553, 390×664, 430×740 and 360×640 needs no scrolling on any screen; desktop at 1440×900 has no overflow.
- Rejected: Openverse/Wikimedia CC0 photos (museum and news shots, not story-worthy) and Unsplash (search refuses automated requests).
