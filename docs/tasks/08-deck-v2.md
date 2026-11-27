# Task 08: funny pitch deck v2 (owner: Codex #2). Start right after Task 06

**Goal:** Create `pitch/deck.html` with its own CSS inside the file. It's an engaging, funny, Gen Z slide deck in the **same look as `landing.html`**: same fonts, loud pink, lime, purple and orange, sticker cards with thick borders and offset shadows, tilted polaroids, emoji stickers and a marquee ticker.

How it works:
- Served at http://127.0.0.1:3000/pitch/deck.html.
- Every slide fits 1440x900 and 1366x768 with no scrolling.
- Arrow keys, space and click move between slides. Show a progress bar and a slide counter.

Slides:
1. **Title:** "RUMMAGE DUBLIN", "Dublin vintage, but make it a quest", and a collage of 6 tilted product photos loaded from `../data/products.json` (Shopify image URLs with `width=1200`).
2. **Hook:** giant "Be honest. Are you unemployed?" with 3 answer stickers.
3. **The problem:** "Gen Z: buys secondhand. Also Gen Z: never visits local vintage sites", with a Vinted vs local Shop "expectation vs reality" meme layout made with CSS and text. Small source link: https://www.irishtimes.com/ireland/2026/06/30/vintage-stores-confident-of-survival-despite-competition-from-online-giant-vinted/
4. **Meme slide:** a two-panel "Me: I'll just browse 🙂 / Also me: copped 6 cardigans 💀" built from product photos and text.
5. **How it works:** 5 questions that react to you live, then a Vibe card, then Cop or Drop, then the Shop's own site, as 3–4 sticker steps.
6. **Pick your Vibe:** 4 Vibe cards (Certified Grunge Goblin, Y2K Chaos Angel, Streetwear Menace, Old Money Cosplayer), each with 2 product photos of that Vibe.
7. **Why Shops care:** anonymous taste data (Vibes, Cop or Drop, clicks), saved only after a 16+ tick, never names or emails. Plus "36 products · 3 Shops · 4 Vibes".
8. **Close:** "Go find your Vibe 🫵", a big "LIVE DEMO →" button linking to `/landing.html`, and the repo github.com/har27il/rummage-dublin.

Rules:
- No downloaded images or Google pictures. Use only product photos from `data/products.json`, emoji, and CSS shapes.
- Keep text short: 15 words or fewer per slide outside the memes.

**Effort:** Create only `pitch/deck.html`. Don't touch any other file and don't commit.

**Verify:** The page opens with no console errors, all 8 slides render, and none of them scroll at 1440x900. Write `docs/reports/codex-deck.md` when done.
