# Notes: update a user (`PUT /users/:id`)

## The plan

The plan was to add `updateUser` to `db/store.js`, then a `PUT /users/:id` route that checks the body (400), looks up the user (404) and returns the updated user (200). It also included extra edge-case tests and this file.

I approved it without edits, including these decisions:

- Both fields are required, because PUT replaces the user's details.
- The body is checked before the id, so a bad body sent to an unknown id gets a 400.
- `POST /users` and duplicate emails were left as they are, to keep the change small.

## Model choice

Claude Opus 5.5, the model the session was already running. The feature is small enough that Sonnet would also have suited it.

## Commit split

One logical change per commit, so each can be understood or reverted on its own:

1. The store function, because the route depends on it.
2. The route with its validation and 404. These belong together, since the route isn't safe without them.
3. Edge-case tests.
4. The fix from the review, kept separate so the problem and its solution stay visible.
5. These notes.
6. The fix from the AI mentor's review, with its test.

## What the review caught

**One real bug, fixed.** The regex that checks emails was very slow on crafted input. A 90 KB email blocked the whole server for over 13 seconds, even though every test was green. Emails over 254 characters are now rejected before the regex runs, and there is a test for it.

**Fixed after the AI mentor's review:** the validation assumed `req.body` always exists. Express 4's JSON parser guarantees that today, but the route would crash without it, so it now treats a missing body as empty and returns 400.

**Confirmed fine:** unknown and non-numeric ids return 404 rather than crashing, a rejected update leaves the user unchanged, and an `id` in the body is ignored.

**Left alone, because it was there before:** malformed JSON returns Express's HTML error page instead of a JSON error, and `POST /users` checks its input less strictly than PUT.
