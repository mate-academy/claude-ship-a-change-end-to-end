# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm install` — install dependencies
- `npm run dev` — start the server with `node --watch` (port from `PORT`, default 3000; see `.env.example`)
- `npm test` — run all tests (Node's built-in `node --test` runner, with `supertest`)
- `node --test tests/update-user.test.js` — run a single test file
- `node --test --test-name-pattern="<pattern>"` — run tests matching a name
- `npm run lint` — ESLint (`eslint:recommended`, CommonJS)

CI (`.github/workflows/ci.yml`) runs `npm run lint` then `npm test` on Node 22 for every push and PR, so both must pass.

## Architecture

Small Express 4 API using CommonJS (`require`), not ES modules.

- `server.js` — builds the `app`, mounts routers (`/users`, `/health`), and exports `app`. It only calls `listen` when run directly (`require.main === module`), so tests import `app` and drive it with supertest without opening a port.
- `routes/*.js` — one Express router per resource, one route per action.
- `db/store.js` — in-memory data store (resets on restart). All data access goes through its exported functions; routes must not touch the underlying arrays directly. New data operations get added here and exported.

Conventions visible in existing routes: ids are parsed with `Number(req.params.id)`, missing records return `404 { error: "User not found" }`, invalid input returns `400 { error: "<message>" }`, and creates return `201`.

## Tests

`tests/` contains `users.test.js`, `update-user.test.js` (the spec for `PUT /users/:id`; don't edit it — implement to satisfy it), and `notes.test.js`, which requires a root `NOTES.md` with real content (≥80 chars). Tests share the store's module state, so they create their own records via `POST /users` rather than relying on seed data beyond users 1 and 2.

`update-user.test.js` expects: `PUT /users/:id` with `name` and `email` → 200 with the updated user; unknown id (9999) → 404; existing id with a missing field → 400. It needs a new store helper (e.g. `updateUser`) exported from `db/store.js`.

## Course workflow

README.md describes a course project: ship the "update a user" endpoint on a branch in logical commits, review before pushing, and open a PR against the main course repo (not the fork). `NOTES.md` should cover the plan, model choice, commit split, and what review caught. Leave the PR open; don't merge it.
