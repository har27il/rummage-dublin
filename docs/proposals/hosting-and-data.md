# Hosting and anonymous event data

## Option 1 — Cloudflare Pages + Workers + D1 (recommended)

Host the static site on Pages; route `POST /api/events` to a Worker backed by an EU-jurisdiction D1 database. Free tiers suit a small launch; paid usage starts only with traffic. Configure EU data location, store only consented anonymous events, and keep the 16+ consent gate in the browser. The Worker must discard IP and user-agent values and validate the permitted event shape.

**Exact change:** replace only `saveEvent(event)`’s local call target with the deployed `/api/events` URL if needed; replace only the `POST /api/events` handler with a Worker handler that inserts `event` JSON, timestamp, and random session ID into D1. Keep its request/response contract unchanged.

## Option 2 — Vercel static hosting + EU Postgres

Host static files on Vercel and make `/api/events` a serverless function writing to an EU-region Postgres database. This has a modest free start, then usage and database costs. Set the database to EU, preserve the 16+ gate, and do not log IP or user-agent. The same two code locations change: `saveEvent(event)` and the endpoint handler.

## Recommendation and rollback

Choose Option 1: one provider, low operational cost, and a small event endpoint. Before switching, export the local JSONL as a backup. Roll back with one command: `git revert <deployment-commit>`; it restores the local endpoint and static-site behaviour.
