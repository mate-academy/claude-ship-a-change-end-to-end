# Notes

## Summary of changes

Added an endpoint to update a user: `PUT /users/:id`.

- `db/store.js`: added `update_user(id, { name, email })`. It looks up the user by id, sets `name` and `email`, and returns the updated user, or `undefined` if the id is not found. It is exported from the module.
- `routes/users.js`: added the `PUT /users/:id` route.
  - Returns 400 with `{ error: "name and email are required" }` if `name` or `email` is missing.
  - Returns 404 with `{ error: "User not found" }` if the id does not exist.
  - Returns 200 with the updated user otherwise.
- `NOTES.md`: created this file, which `tests/notes.test.js` requires.

## Commits

The change was not split into multiple commits, since the feature was small.

## Testing

`npm test` passes (9 of 9 tests), including `tests/update-user.test.js`. `npm run lint` is clean.

## Known limitations

- Validation only checks that the fields are present. It does not check types, whitespace-only values, or email format. `POST /users` behaves the same way.
- The store method is named `update_user` as requested, which differs from the camelCase names used elsewhere in the store.

## Model

Written with Claude Sonnet 5.5 (`claude-sonnet-5-5`) in Claude Code.
