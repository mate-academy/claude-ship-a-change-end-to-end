# Notes: update a user (`PUT /users/:id`)

## Plan

I didn't use plan mode for this change. I ran `npm test` to see what was failing, then asked Claude to fix it. The change needed two pieces:

- `db/store.js`: an `updateUser(id, { name, email })` helper. It updates the matching user in place and returns it, or returns `undefined` if no user has that id. This follows the same pattern as `getUserById` and `createUser`.
- `routes/users.js`: a `PUT /:id` route that validates the body and then calls the store.
  - It returns 400 when `name` or `email` is missing, isn't a string, or is blank, and when `email` has no `@`.
  - It returns 404 when there is no user with that id. A non-numeric id is treated the same way.
  - Otherwise it returns 200 with the updated user.

The route validates before it looks the user up. That way, a bad body always gets a 400 and the store only runs on valid input.

## Model

Claude Opus 5.5 (the default model in my Claude Code session).

## Commits

The work is on the `feature/update-user` branch in three commits, one for each logical change:

1. Add `updateUser` to the store (data access on its own).
2. Add the `PUT /users/:id` route, which builds on the store helper.
3. Add `NOTES.md`.

## Review

`npm test` passes all 9 tests. Things to double-check in review:

- The email check is deliberately minimal (it only looks for `@`).
- `PUT` replaces both fields, so partial updates are rejected with a 400 rather than merged.
- `POST /users` still doesn't trim input or check emails, so the two routes are now slightly inconsistent.
