# NOTES: update-user endpoint

## Plan
Claude proposed it and I approved it without edits: add `updateUser` to `db/store.js`, add `PUT /users/:id` in `routes/users.js` (400 for missing or invalid fields, 404 for an unknown id, 200 with the updated user), commit in small steps, review the diff, then open the PR. The provided tests were not edited.

## Model
Claude Sonnet 5.5. The change is small and well specified by the tests, so a larger model was not needed.

## Commits
1. Store helper (`updateUser`)
2. Route and validation (`PUT /users/:id`)
3. These notes

The data layer comes first so the route commit only uses something that already exists, and each one can be read on its own.

## Review
Claude reviewed the diff and probed edge cases. Missing body, blank or non-string fields and an array body return 400. A non-numeric or unknown id returns 404. An `id` sent in the body is ignored. Nothing needed fixing in the new code. Two existing behaviours were left alone as out of scope: malformed JSON gets Express's default 400 (not the `{ error }` shape), and `POST /users` does not check field types.
