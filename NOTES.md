# Notes: `PUT /users/:id`

## Plan
Add an `updateUser` helper to `db/store.js` and a `PUT /:id` route in `routes/users.js` that returns 400 for missing or invalid fields and 404 for an unknown id. I approved the plan without edits.

## Model
Claude Sonnet. The change is small and well specified by the provided tests.

## Commits
One logical change each: the store helper, then the route that uses it, then these notes.

## Review
The review confirmed that a missing body, non-string or blank fields and malformed JSON return 400, an unknown or non-numeric id returns 404, and an `id` in the body is ignored.

Known limits, left as they are: the email format is not checked, values are saved without trimming, and `POST /users` validates less strictly than `PUT`.
