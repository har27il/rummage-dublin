# Issues worker report

## #4 Backup deck

Created `pitch/deck.html`: five keyboard-navigable slides with the supplied screenshots. Verified five `<section class="slide">` elements are present.

## #5 Privacy

Created `docs/privacy.md`, including the exact 16+ consent line, anonymous-event scope, excluded data, future-email note, and lawyer review flags.

## #2 Hosting and data

Created `docs/proposals/hosting-and-data.md`: two options, a recommendation, the limited `saveEvent`/endpoint code changes, and `git revert <deployment-commit>` rollback.

## #3 More Shops

Created importers for Ani Vintage and Vindee Vintage. Their output:

```
Ani Vintage: 8 items
Vindee Vintage: 8 items
```

`data/new-shops.json` contains two Shops and 16 products. Each importer makes one Shopify feed request and excludes unavailable, imageless, and fur items. The initial URL audit received HTTP 200 for two product URLs, then Shopify returned HTTP 429 for the rest; repeated checks remained rate-limited, so HTTP-200 proof for every URL is pending a later, spaced recheck.

## Verification and handoff constraint

`node --test` passed: 6/6 tests. Required Git commits could not be made because this worktree’s Git index is outside the writable sandbox (`.../.git/worktrees/Ecommerce-issues/index.lock: Permission denied`). `hc send` could not run because `hc` is not installed/available on PATH.
