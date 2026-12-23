# Notes

## Goal
Implement `PUT /users/:id` so an existing user can be updated by ID.

## Plan
- Add `updateUser()` to `db/store.js`, keeping all data access in the store.
- Add the PUT route to `routes/users.js` with `name` and `email` validation:
  - 400 for invalid input
  - 404 for an unknown user
  - 200 with the updated user on success

## Model
Claude Sonnet 5.5.

## Tests
7 of 9 tests passed before this file was created. The only 2 failures were the `NOTES.md` checks in `tests/notes.test.js`, because the file did not exist yet. All PUT endpoint tests (`tests/update-user.test.js`) passed. The suite has not been re-run since `NOTES.md` was added.

## Code review
No blocking bugs found. Two low-severity observations were left unchanged because they are outside this task:
- POST `/users` has weaker validation than PUT (it accepts any truthy value, untrimmed), so it can create users that PUT would reject.
- POST `/users` has no request-body guard (`req.body` is destructured directly), unlike PUT.

## Commits
1. `5c4f4ab` feat: add user update support to store
2. `8f38dd8` feat: add validated PUT users endpoint
