# Notes: `PUT /users/:id`

## Plan
Add an `updateUser` helper to `db/store.js`, then a `PUT /users/:id` route that returns 400 unless `name` and `email` are non-empty strings, 404 for an unknown user, and 200 with the updated user. The plan was approved without edits.

## Model
"Opus in plan mode, else Sonnet": Opus for working out the design and edge cases, Sonnet for carrying out a small, well-defined build.

## Commits
Repository setup (`CLAUDE.md`, shared permissions), then the store helper, then the route, then these notes. Each is one logical change, with the data layer in place before the route that uses it.

## Review
Claude reviewed the diff and found no bugs in the update, not-found or missing-field paths. Blank values, wrong types, a non-numeric id and a request with no body were also checked.

Known limits, left as they are:
- `email` is not checked for format.
- Values are stored as sent, without trimming surrounding spaces.
- `POST /users` still has looser validation than `PUT`.
- Malformed JSON gets Express's default error page rather than a `{ error }` response.
