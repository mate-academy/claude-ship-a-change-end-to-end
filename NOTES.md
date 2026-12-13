# Notes: PUT /users/:id

## Plan

The approved plan was: add `updateUser` to `db/store.js`, add the `PUT /users/:id`
route in `routes/users.js`, validate the body first (400), then update through the
store (404 if the user is missing). It was approved without edits.

## Model

The plan was made with Claude Opus 5.5 and the code was written with Claude
Sonnet 5.5. Planning is where the edge cases get decided; after that the change
was small and well specified.

## Commits

1. The store helper (data layer).
2. The route with validation and the 404 path (HTTP layer).
3. These notes.

Each commit can be reviewed on its own.

## Choices

- PUT replaces the user, so both `name` and `email` are required.
- `id` comes only from the URL. An `id` in the body is ignored.
- A non-numeric id returns 404, the same as `GET /users/:id`.
- The email check is deliberately loose (`something@something.tld`).

## Review

A self-review with extra requests covered unknown and non-numeric ids, missing,
blank and non-string fields, a bad email, an `id` in the body and a request with
no body.

- Fixed: an email with surrounding spaces was rejected, and a name would have
  been stored untrimmed. Both values are now trimmed.
- Left as is: malformed JSON gets Express's default HTML 400 page. This affects
  every route, so it is outside this change.
- Left as is: `POST /users` does not check the email format or field types.
