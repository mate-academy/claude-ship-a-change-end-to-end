# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install
npm run dev     # node --watch server.js, port 3000 unless PORT is set
npm start
npm run lint    # eslint .
npm test        # node --test (built-in runner, with supertest)

node --test tests/users.test.js                               # one file
node --test --test-name-pattern="404" tests/users.test.js     # matching tests only
```

CI (`.github/workflows/ci.yml`) runs `npm install`, `npm run lint` and `npm test` on Node 22 for every push and pull request.

## Architecture

A small Express 4 API in CommonJS.

- `server.js` builds the app, applies `express.json()` and mounts one router per resource from `routes/`. It listens only when run directly, so tests import `app` and pass it to supertest without opening a port.
- `routes/` handles HTTP concerns: parsing params, validating input and choosing status codes. All data access goes through `db/store.js`.
- `db/store.js` is an in-memory stand-in for a database and knows nothing about HTTP. It is synchronous, returns live object references, and signals "not found" by returning `undefined`, which routes turn into a 404. State resets on restart and is shared by all tests within a test file.

Conventions in the existing routes: one route per action with a comment naming method and path, `Number(req.params.id)` for ids, and errors as `{ error: "message" }`.

Nothing loads `.env` files; `PORT` must be set in the environment.

## Course project

`README.md` defines the current task: add `PUT /users/:id` that updates a user, rejects missing or invalid fields with 400, returns 404 for an unknown user, and goes through `db/store.js`.

- Do not edit `tests/update-user.test.js`; make it pass.
- `tests/notes.test.js` requires a root `NOTES.md` (at least 80 characters) covering the plan and any edits to it, model choice, commit split and what review caught.
- Make one logical change per commit and review the changes before pushing.
- The pull request targets `main` of the main course repository, not the fork. Its description says what changed, why and what to test. Leave it open; do not merge or close it.
