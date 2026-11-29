# NOTES

## Plan
Added `PUT /users/:id` with an `updateUser` helper in `db/store.js`, following the existing route -> store pattern. The plan was edited before approval to also cover edge cases found during the review: stricter validation (string type, non-empty after trim, simple email check), a 400 for ids that are not positive integers, a JSON error for malformed request bodies, a JSON 404 for unknown routes, and the store returning copies instead of its internal objects.

## Model
Started planning and the first review with Opus 5.5, then switched to Sonnet 5.5 for the implementation. The change is small and well specified by the tests, so the faster model was enough.

## Commits
1. store: copies + `updateUser` helper (data layer only)
2. users: validation + `PUT /users/:id` (routes)
3. server: JSON 404 + error handler
4. tests: edge-case coverage
5. docs: this file

One layer per commit, so each can be read and reverted on its own.

## What the review caught
- `Number("0x1")` resolved to user 1, and `"abc"` gave 404 instead of 400.
- `!name || !email` accepted numbers, objects and whitespace-only strings.
- Malformed JSON returned an HTML stack trace.
- `getAllUsers()` exposed the internal array to mutation.
- Confirmed fine: 404 for a missing user on PUT, and the user's id cannot change through PUT.
