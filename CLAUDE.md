# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```sh
npm install
npm run dev     # node --watch server.js (port from PORT, default 3000)
npm run lint    # eslint .
npm test        # node --test

node --test tests/users.test.js                                    # one file
node --test --test-name-pattern="missing field" tests/update-user.test.js   # one test
```

CI (`.github/workflows/ci.yml`) runs on Node 22: `npm install`, `npm run lint`, `npm test`. Both lint and tests must pass.

## Architecture

A small Express 4 API in CommonJS, used as a course starter repo.

- `server.js` mounts one router per resource from `routes/` and exports `app`. It only calls `listen` when run directly, so tests drive `app` through supertest without opening a port.
- Routes never hold data themselves: all access goes through the helper functions in `db/store.js`. A new data operation means adding a store function and calling it from the route.
- The store is in-memory and resets on restart. Within one test process its state is shared, so earlier requests in a test file affect later ones.
- Route conventions (see `routes/users.js`): convert `req.params.id` with `Number()`, report errors as `{ error: "..." }`, use 404 for a missing record, 400 for invalid input and 201 on create.

`.env` is not loaded by the app (there is no dotenv); `PORT` has to be set in the shell environment.

## Course assignment

`README.md` defines the current task: add `PUT /users/:id` with input validation (400) and a not-found response (404), going through `db/store.js`.

- Do not edit `tests/update-user.test.js`; it is the grading test.
- A `NOTES.md` at the root is required (`tests/notes.test.js`, at least 80 characters). It covers the approved plan and any edits to it, the model chosen and why, how commits were split and why, and what the review caught. It should report what actually happened.
- Commit one logical change at a time, with messages understandable without the diff.
- Open the pull request against the main course repository, not the fork. The description says what changed, why, and what to test, including the not-found and invalid-input cases. Leave the PR open: do not merge or close it.
