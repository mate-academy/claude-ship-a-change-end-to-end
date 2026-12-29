# Notes

## Plan

The plan was to add a `PUT /users/:id` endpoint in two parts: an `updateUser` helper in `db/store.js` and the route in `routes/users.js`. It covered 200 with the updated user, 404 for an unknown id, and 400 when `name` or `email` is missing. The tests were not to be changed.
The plan was approved without edits because it already covered every case in `tests/update-user.test.js`. It also had an optional README commit, which was skipped because the README doesn't document endpoints.

## Model

Sonnet 5.5 was used because the change is small and well covered by tests, so a more powerful model wasn't needed.

## Commits

The work was split into two code commits:

1. `Add updateUser helper to the store`: updates the name and email, or returns `undefined` if the id doesn't exist.
2. `Add PUT /users/:id endpoint`: validates the input and returns 200, 400 or 404.

The route depends on the helper, so the helper came first. Each commit contains one logical change and can be reviewed separately.

## Review

The review confirmed that the endpoint returns 200, 404 and 400 as required, that updates persist, and that extra fields such as `id` are ignored.

It found one blocker: `NOTES.md` was not committed, so its tests would fail in CI. This was fixed by committing the file.

Known limitations, left unchanged because they are outside the task:

- Non-string and whitespace-only values are accepted. `POST` has the same behavior.
- Email format and uniqueness are not checked.
- Ids such as `0x1` are converted to `1`.
- Malformed JSON returns 400, but as HTML instead of the `{ error }` format.

A request with both a missing field and an unknown id returns 400, because validation runs first, as in `POST`.
