# Rummage Dublin MVP report

## Built

- A phone-first, single-page Rummage Dublin experience with landing, seven-question Vibe quiz, shareable 9:16 result card, Cop or Drop controls (including touch drag), picks, and Shop cards.
- Quiz and product matching for `grunge`, `y2k`, `oldmoney`, and `streetwear`, with budget filtering and fallback products when the selected Vibe has fewer than six matches.
- PNG card download and Web Share API support, with clipboard fallback.
- Consent-gated anonymous event saving through `saveEvent(event)`. Events contain only the session-scoped random ID, allowed event data, type, consent, and timestamp.
- A Node built-in-only server at `127.0.0.1:3000` that serves only workspace static files, blocks path traversal and `data/responses.jsonl`, and validates event requests before appending JSON Lines.
- Node test coverage for the required server routes and request validation. Tests write only to a temporary response file; no `data/` files were edited.

## Commands run

`node --check server.js`

```text
(no output; exit code 0)
```

`node --check app.js`

```text
(no output; exit code 0)
```

`node --test`

```text
✔ serves the landing page (102.2526ms)
✔ appends one valid consented event (18.798ms)
✔ rejects missing consent without appending (11.3335ms)
✔ rejects unknown fields and oversized bodies (10.5527ms)
✔ hides event data and traversal paths (13.7926ms)
ℹ tests 5
ℹ suites 0
ℹ pass 5
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 511.798
```

`git diff --check`

```text
(no output; exit code 0)
```

## Commits

- `3389039 Build Rummage Dublin MVP`

## Unfinished

Nothing.
