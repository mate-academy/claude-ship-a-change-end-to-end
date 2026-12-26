# Notes: PUT /users/:id

## Plan and edits

The approved plan was to add an `updateUser` helper to `db/store.js` and a `PUT /users/:id` route that uses it. The route requires both `name` and `email`, returns 400 with a clear message when either is missing or invalid, and returns 404 when the user doesn't exist.

I edited the plan before approving it:

- Removed a proposed extra test file and its commit, so no test files are touched.
- Spelled out what this file must cover.
- Required my explicit approval before any push or pull request.

## Model

Claude Opus 5.6 (`claude-opus-5-6`). It was already selected as the default in my session, and I kept it because it suited the task.

## Commits

1. **Store helper:** the data-access change, which stands on its own.
2. **PUT route with validation:** the API behaviour, built on the helper. Validation is in the same commit so the endpoint never exists without it.
3. **These notes:** documentation, kept apart from the code.

Each commit is one logical change that can be reviewed separately, in dependency order.

## Review

Claude reviewed the diff and sent real requests to a running server. No bugs were found in the new code, so there was no fix commit.

Confirmed as fine:

- Unknown ids (`9999`) and non-numeric ids (`abc`) return 404 with `User not found`. The provided 404 test passed even before the route existed, so the response body was checked too.
- Missing, blank, non-string and malformed-email values return 400 and leave the user unchanged.
- An `id` in the request body is ignored.

Noticed and left alone as outside this change:

- Malformed JSON returns 400, but as Express's default HTML error page with a stack trace, not JSON. This comes from the app-wide setup in `server.js` and already affected POST.
- POST validates less strictly than PUT: it only checks that both fields are present.
- Neither POST nor PUT rejects an email that another user already has.
