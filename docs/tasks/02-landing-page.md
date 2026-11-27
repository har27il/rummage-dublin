# Task 02: Pitch landing page plus HD image boxes (owner: Codex)

**Goal:** Harshil presents Rummage Dublin in about 20 minutes. Build `landing.html` (with styles in `landing.css`, or added to `styles.css`) as a beautiful, presentable landing page in the same loud sticker style as the quiz. It should work on a laptop screen and at 375px wide.

Sections, in order:
1. **Hero:** "Rummage Dublin", "Dublin vintage, but make it a quest", and a big "Take the quiz" button linking to `/` (the quiz).
2. **The problem:** Gen Z buys secondhand on apps like Vinted, while Dublin's independent vintage Shops' own websites get few visits. Small source link: https://www.irishtimes.com/ireland/2026/06/30/vintage-stores-confident-of-survival-despite-competition-from-online-giant-vinted/
3. **How it works:** 3 steps: a 7-question unhinged Vibe quiz, a shareable Vibe card, then Cop or Drop on real pieces. Every pick links straight to the Shop's own site.
4. **Fresh from the rails:** a grid of 8 products from `data/products.json` (2 per Vibe). Each shows the photo, title, €price and Shop name, and links to the product `url` in a new tab with `rel="noopener"`.
5. **The Shops:** cards from `data/shops.json`.
6. **For Shops:** anonymous taste data (Vibes, Cops, Drops, clicks), saved only after a 16+ consent tick, which feeds "what Gen Z wants" insights. Never names or emails.
7. **Footer CTA:** "Find your Vibe", linking to `/`.

**Images (landing and quiz):** every product photo sits in a fixed-ratio box: `aspect-ratio: 4 / 5`, `width: 100%`, `object-fit: cover`, never stretched. Add `loading="lazy"` below the fold and `decoding="async"`. Apply this to the Cop or Drop card, the picks grid and the landing grid. Image URLs are Shopify CDN links ending in `width=1200`. For `srcset`, swap that number to make 600w, 1200w and 1800w versions.

**Effort:** Only touch `landing.html`, `landing.css` (or `styles.css`) and the image parts of `app.js` and `styles.css`. Never edit `data/`. Keep it plain HTML, CSS and JS: no frameworks and no build step. Commit on `mvp` with no co-author trailer, and don't push.

**Verify:**
- `node --test` passes.
- `GET /landing.html` returns 200, and the server serves it without any change to `server.js` validation.
- Nothing is wider than the viewport at 375px.
- Paste the output in `docs/reports/codex-landing.md`, then run `hc send t2y "docs/reports/codex-landing.md"`.
