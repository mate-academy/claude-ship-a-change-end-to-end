# Notes: `PUT /users/:id`

## Plan
Add `updateUser` to `db/store.js`, add a `PUT /users/:id` route that requires `name` and `email` as non-blank strings (400) and returns 404 for an unknown id, then write these notes. I approved the plan Claude wrote without edits.

## Model
Claude Sonnet 5.6. The change is small and follows patterns already in the repo, so it was enough.

## Commits
1. The store helper.
2. The route with its validation and not-found response.
3. These notes.

Splitting data access from HTTP handling lets each commit be read on its own.

## Review
Claude reviewed the branch diff and tried blank and non-string values, a missing body, an array body, `null` and malformed JSON, a non-numeric id and an extra `id` field. Nothing needed a code change.

Known limits, left out of scope:
- There is no email format check, matching `POST /users`.
- `POST /users` still accepts non-string values.
- Malformed JSON gets Express's default 400 response instead of an `{ error }` body.
- Validation runs before the lookup, so an unknown id with a bad body returns 400.
