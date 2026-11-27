**Goal:** Add products from more Dublin vintage Shops. The current 3 Shops (Siopaella, A Store Is Born, 35 Vintage) run on Shopify. Their `/products.json` feed works only when requested with the header `Accept: application/json`; without it, Shopify returns a "Verifying your connection" bot check.

Next candidates:
- Nine Crows (ninecrows.com; the old ninecrows.ie no longer resolves). Not Shopify, and its WooCommerce Store API returns 404.
- Dirty Fabulous (dirtyfabulous.com, Squarespace).
- Any other Dublin vintage shop with an online store.

**Effort:**
- Write one `scripts/import-<shop>.mjs` per Shop, using only Node 24 built-ins.
- Each writes about 8 in-stock items that have an image, in the schema `{id, shopId, title, price, currency: "EUR", image, url, vibe}`. `vibe` is one of `grunge`, `y2k`, `oldmoney` or `streetwear`. Skip fur.
- Add Shop entries in the schema `{id, name, address, hours, mapUrl, instagram, website}`.
- Write the output to `data/new-shops.json` for review. Do not overwrite `data/products.json` or `data/shops.json`.
- Keep traffic light: one request per page.

**Verify:** In the PR, paste each script's output (item count), plus proof that every `url` returns HTTP 200.

---
**Rules for this repo:** Read `GLOSSARY.md` first and use its words. Branch off `mvp` (there is no `main` on GitHub yet) and open a PR into `mvp`. Do not deploy, create accounts or add outside services, because Harshil approves those. Do not edit `index.html`, `styles.css`, `app.js`, `server.js` or `tests/`, since Codex is building them right now in task #1.
