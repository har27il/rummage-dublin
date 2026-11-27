Goal: Do the 4 GitHub issues Kevin's agent couldn't. Their full specs are in docs/tasks/issues/. Work in this order and make one commit per issue on branch `issues` (this folder is a git worktree):
1. issue-4-deck.md: the 5-slide backup pitch deck as a single `pitch/deck.html`, with arrow keys to change slides. Use the screenshots in docs/screenshots/. **3-minute budget; do it first.**
2. issue-5-privacy.md: `docs/privacy.md`.
3. issue-2-hosting.md: `docs/proposals/hosting-and-data.md` (proposal only; deploy nothing).
4. issue-3-more-shops.md: `scripts/import-*.mjs` writing to `data/new-shops.json`. Network is allowed for this one; be polite with requests.

Effort: Don't touch index.html, app.js, styles.css, landing.*, server.js, tests/ or data/products.json/shops.json. Don't push, don't open PRs and don't run gh. In each commit message, write "Closes #N" where N is the issue number.

Verify: `node --test` still passes. pitch/deck.html opens and shows 5 slides. Each import script runs and prints its item count. Write your report to docs/reports/codex-issues.md, then run: hc send t2y "issues done: docs/reports/codex-issues.md". After the deck commit, also run: hc send t2y "deck done"
