# Notes: `PUT /users/:id`

## Plan

Add `updateUser` to `db/store.js`, add the `PUT /users/:id` route with validation and a 404 for unknown users, write these notes, and run `npm test`. The plan text was not edited before implementation.

Both `name` and `email` must be strings that are not blank, otherwise the response is 400. Validation runs before the lookup, so an invalid body gets 400 even for an unknown id.

## Model

Claude Sonnet 5.5. The change is small, well specified and covered by existing tests, so it suited planning, building and reviewing it.

## Commits

1. Store helper (`updateUser`)
2. Route with validation and 404
3. These notes

The route depends on the helper, so the helper goes first and each commit builds on the one before it. Data access and HTTP handling can be reviewed separately.

## Review

Claude reviewed the diff and sent extra requests to the endpoint. No code changes came out of it.

Confirmed fine: unknown, non-numeric and decimal ids such as `1.5` return 404; missing, non-string and blank fields, array bodies, form bodies and empty requests return 400; a rejected request leaves the data unchanged; an `id` in the body is ignored.

Known limitations, left as they are:

- Email format and duplicate emails are not checked.
- Values are stored as sent, including surrounding spaces.
- `Number()` accepts ids such as `1.0` and `0x1` as user 1, as `GET /users/:id` does.
- Malformed JSON gets Express's default HTML 400, not a `{ error }` body. Outside production that page includes the stack trace.
- `POST /users` is still looser than `PUT` and accepts numbers and blank strings.

A second pass with Claude Code's `/code-review` before pushing found no bugs needing a fix. The items it raised are covered by the limitations above. The error page and the id and `POST` behaviour come from existing code, so changing them is outside this change.
