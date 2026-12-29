# Notes: `PUT /users/:id`

## What was in the plan, and did you edit it?
The plan was to add `updateUser` to `db/store.js` and a route in `routes/users.js` that returns 404 for an unknown id, validates the input, then updates. Both fields are required because PUT replaces the user; each must be a non-blank string, and the email must look like `x@y.z`. It also added tests for cases the provided ones don't cover. I approved it without edits.

## Which model did you choose, and why?
Claude Sonnet 5.6. The change is small, follows a pattern already in the code, and its expected behavior is spelled out by the provided tests, so I didn't switch to a larger model such as Opus.

## How did you split your commits, and why?
The feature, its extra tests and the fix found in review each have their own commit (the fix together with its test), so each can be read or reverted on its own. The notes are committed separately from the code, including later updates to them.

## What did the review catch or confirm?
`/code-review` found no functional bug in the new handler or store function, and flagged that this file was still missing. Edge-case requests confirmed the not-found path and field validation. They also showed that malformed JSON returned an HTML error page with a stack trace, which is fixed: it now returns 400 with `{ "error": ... }`.

Left unchanged as outside this change: `POST /users` validates less strictly than PUT, and ids such as `0x1` or `1.0` are accepted, as on `GET /users/:id`.
