# Notes: update-user endpoint

## Plan
Add `updateUser` to `db/store.js`, then add `PUT /users/:id` to `routes/users.js`:
400 for missing or invalid `name`/`email`, 404 for an unknown id, 200 with the
updated user otherwise. I asked Claude Code to carry out the whole assignment;
it posted this plan in the chat before building. It did not use plan mode, and
the plan was not edited.

## Model
Claude Sonnet 5.5. The change is small, follows an existing pattern and has
tests that define the expected behaviour, so a larger model was not needed.

## Commits
1. Store helper (data access).
2. Route with validation and the not-found response (HTTP behaviour).
3. Name trimming, a fix found in review.
4. These notes.

Each commit does one thing and can be reviewed on its own.

## Review
Claude reviewed the diff and sent edge-case requests to the endpoint.

- Fixed: a name with surrounding spaces was stored with the spaces.
- Fine: no body, non-JSON body, array body, non-string or blank fields and a
  badly formed email return 400; a non-numeric id returns 404; an `id` in the
  body is ignored.
- Left alone (app-wide, outside this change): malformed JSON gets Express's
  default HTML 400 page, and `POST /users` validates less strictly than the
  new `PUT`.
