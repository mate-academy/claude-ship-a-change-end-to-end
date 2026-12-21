# Notes: `PUT /users/:id`

## Plan
The plan added an `updateUser` helper to `db/store.js` and a `PUT /users/:id` route to `routes/users.js`, returning 200, 400 or 404. Before the plan was written, I chose stricter validation than `POST /users` has (non-blank strings and a basic email shape, trimmed) and a scope covering everything through the pull request. I approved the plan without edits.

## Model
Claude Sonnet 5.5. The change is small and well specified by the provided tests, so it did not call for a larger model.

## Commits
1. The store helper.
2. The route and its validation.
3. These notes.

The data layer comes first so that each commit works on its own, and each can be reviewed separately.

## Review
`/code-review` found no correctness bug in the new endpoint. It flagged the missing `NOTES.md` (this file) and three things I left unchanged because they follow existing behaviour:

- `POST /users` still has looser validation than `PUT`.
- Malformed JSON gets Express's default HTML error page, which includes a stack trace outside production mode.
- Ids such as `0x1` or `1.0` resolve to user 1, as they do on `GET /users/:id`. On `PUT` this means they write to that user.
