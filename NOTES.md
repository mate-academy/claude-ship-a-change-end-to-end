# Notes: `PUT /users/:id`

## Plan

Add `updateUser` to `db/store.js`, then a `PUT /users/:id` route that returns 404
for an unknown user, 400 for invalid input, and the updated user otherwise. Both
`name` and `email` are required, because `PUT` replaces the user's editable
fields. Claude proposed the plan in the chat, and I approved it without edits.

## Model

Claude Sonnet 5.6, the model the session was already using. The change is small
and well covered by tests, so it was enough.

## Commits

1. The store helper.
2. The route and its validation.
3. These notes.

The data change and the HTTP behavior can each be read and reviewed on their own.

## Review

Claude reviewed the diff and sent extra requests to the endpoint: no body, a
non-JSON body, an array, `null`, numeric and blank values, a bad email, an extra
`id`, padded strings and a non-numeric id. All behaved as intended, so no code
changed.

Known limits, left alone because they are outside this change:

- Malformed JSON gets Express's default 400 response, not a JSON error.
- `POST /users` validates less strictly than `PUT`.
- Duplicate emails are allowed.
