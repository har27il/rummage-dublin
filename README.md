# Rummage Dublin

**Dublin vintage, but make it a quest.**

## ▶ Try it live

- **Landing page:** https://har27il.github.io/rummage-dublin/landing.html
- **Quiz:** https://har27il.github.io/rummage-dublin/
- **Pitch deck:** https://har27il.github.io/rummage-dublin/pitch/deck.html

(The live demo saves no Visitor data, because GitHub Pages only serves files.)

Rummage Dublin is a Gen Z quiz that sends people to Dublin's independent vintage Shops. Visitors answer 5 unhinged, Irish-flavoured questions that react to their answers, get a shareable Vibe card, and then play **Cop or Drop** on real pieces. Every pick links straight to the Shop's own website.

![Landing page](docs/screenshots/readme-1-landing.png)

## Why

Gen Z buys secondhand, but often on apps like Vinted, while Dublin's independent vintage Shops' own websites get few visits ([Irish Times, June 2026](https://www.irishtimes.com/ireland/2026/06/30/vintage-stores-confident-of-survival-despite-competition-from-online-giant-vinted/)). Rummage Dublin makes finding them fun and sends the traffic to the Shops.

## What it does

| | |
|---|---|
| **Reactive quiz** | 5 questions per visit, drawn from a pool of Irish Gen Z questions ("Spice bag or chicken fillet roll?", "Tayto or King?", "Pick your Irish mammy phrase"). They get more unhinged as you go, with a roast after every answer. The budget question is always 2nd. |
| **Where do you rummage?** | An optional first step: Menswear, Womenswear or Both. It decides which pieces show in Cop or Drop. It is never saved. |
| **Vibe card** | One of 4 gender-neutral Vibes: Certified Grunge Goblin, Y2K Chaos Agent, Streetwear Menace, Old Money Cosplayer. The card is a 1080×1920 story image: a current meme written for your Vibe (2 per Vibe, e.g. a GTA 6 "… will appreciate this" pop-up, "Baby you buggin'", "In this town everybody goes out partying except me"; pictures in `assets/memes/`), plus "this is so me" callouts (toxic trait, Roman Empire, red flag, most likely to) and a random aura score. **Share** sends the image itself (Instagram stories, WhatsApp), and **Save image** saves it (on iPhone through the share sheet). |
| **Cop or Drop** | Swipe through at least 6 real products of your Vibe within budget. If too few fit the budget, "Stretch pick 👀" items fill the gap. The order is shuffled on every visit. |
| **Your picks** | Each pick opens the product on the Shop's own website. "Not feeling it? Keep it secondhand" links search Vinted and Depop. |
| **Shops** | Address, hours, a map link and the website for each Shop. |
| **Taste data** | Anonymous events (quiz answers, Vibe, Cop or Drop, clicks) are saved **only after a "16 or older" tick-box**. No names, emails, IP addresses or user agents are ever stored. |

## Screenshots

| Quiz | Vibe card |
|---|---|
| ![Quiz question](docs/screenshots/readme-2-quiz.png) | ![Vibe card](docs/screenshots/readme-3-vibe.png) |

| Shops | Pitch deck |
|---|---|
| ![Shops](docs/screenshots/readme-4-shops.png) | ![Pitch deck](docs/screenshots/readme-5-deck.png) |

## Run it

You need Node 20 or newer. There are no dependencies to install.

```
npm start
```

Then open:
- http://127.0.0.1:3000/landing.html: the pitch landing page
- http://127.0.0.1:3000/: the quiz
- http://127.0.0.1:3000/pitch/deck.html: the slide deck (arrow keys)

Answers saved with consent go to `data/responses.jsonl`. Git ignores that file and the server never serves it.

## Tests

```
node --test
```

This covers the server (consent required, field validation, 5 KB body limit, hidden data file, path traversal blocked) and the adaptive question engine (5 questions, budget always 2nd, no repeats, escalation, roast lines).

## Project layout

| Path | What |
|---|---|
| `index.html`, `app.js`, `styles.css` | The quiz app |
| `adaptive.js` | Question engine: picks the next question from your answers and writes the roast |
| `vibes.js` | Vibe names, memes and captions, callouts, Menswear/Womenswear filtering and the Cop or Drop queue |
| `card.js` | Draws the shareable 1080×1920 Vibe card on a canvas |
| `landing.html`, `landing.css` | Pitch landing page |
| `pitch/deck.html` | Slide deck |
| `server.js` | Tiny Node server (built-ins only): static files plus `POST /api/events` |
| `data/products.json`, `data/shops.json` | 36 HD products from 3 Shops: Siopaella, A Store Is Born, 35 Vintage |
| `GLOSSARY.md` | Project vocabulary (Shop, Visitor, Vibe and more) |
| `docs/` | Task specs, reports, screenshots, privacy notice and hosting proposal |

## Status and next steps

This was built in one hackathon session. It runs locally only, and there is no public URL yet. Before going live:
1. Get each Shop's OK to show their products and photos (issue #6).
2. Choose hosting and an EU data store (see `docs/proposals/hosting-and-data.md`).
3. Publish the privacy notice (`docs/privacy.md`).
4. Add more Shops (`scripts/import-*.mjs` and `data/new-shops.json`, still to be checked).

Product names, prices and photos belong to their Shops and are linked from their own websites.
