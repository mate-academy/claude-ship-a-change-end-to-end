# Notes: update-user endpoint

## Plan
I planned before building: a new `updateUser(id, { name, email })` in `db/store.js` (returns `undefined` for an unknown id, like `getUserById`), then `PUT /users/:id` in `routes/users.js` that validates first, then looks the user up, and answers 400, 404 or 200. The plan also named edge cases: no request body at all, non-string values, blank values and a non-numeric id. I approved it without changes. One thing I noted up front: the provided 404 test already passed before any code existed, because an unknown route returns 404 by itself, so it proved nothing until the route existed.

## Model
Claude Sonnet 5.5. The change is small and follows existing patterns, so a mid-sized model was enough and keeps it fast; a bigger model would not have changed the outcome here.

## Commits
Three commits, one logical change each: (1) the store helper, (2) the route plus extra edge-case tests, (3) this file. The store function can be read and tested on its own, and the route depends on it. The provided test file is untouched; extra tests are in `tests/users-update-extra.test.js`.

## Review
I reviewed the diff myself before pushing. What held up: validation runs before the lookup, `req.body || {}` stops a crash when no body is sent, a rejected update leaves the user unchanged, and the not-found path returns the same JSON as `GET /users/:id`. Two things to know: `PUT` trims whitespace but `POST` does not, so the two are slightly inconsistent, and neither checks for duplicate emails. I left both alone to keep the change small.
