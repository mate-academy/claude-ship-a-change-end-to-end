# Notes: PUT /users/:id

## Plan
I planned in read-only plan mode first. The plan added `updateUser` to `db/store.js` and a `PUT /:id` route in `routes/users.js`. The route requires non-blank string `name` and `email`, checks the email format, and returns 404 for an unknown id. I approved it as written, with no edits.

## Model
Planning ran on Opus 5.5 and the implementation on Sonnet 5.5. The change is small and follows an existing pattern, so a faster model was enough once the plan was fixed.

## Commits
1. Store helper (`updateUser`). It has no HTTP concerns and can be understood and reverted on its own.
2. The route with validation and 404 handling, which depends on the helper.
3. This file, first version.
4. Strict id check for PUT, a follow-up fix that came out of the review. It is separate so the fix is easy to see and revert.
5. This update to the review notes.

## Review
I probed the endpoint directly with edge cases and read the code for bugs.

**Found and fixed**
- Loose id parsing. `Number(req.params.id)` turns `0x1`, `1e0`, `+1` and `%201` into id 1, so `PUT /users/0x1` updated user 1. GET already behaves this way, but a write should not. The PUT route now requires plain digits and returns 404 otherwise (own commit). GET is unchanged. A leading-zero id like `01` still maps to user 1; I left that alone.

**Kept on purpose**
- Validation runs before the id lookup, so an invalid body sent to an unknown id returns 400, not 404. The body is wrong whichever user it targets, so the client can fix it without first learning whether the id exists. Doing the lookup first would also need a separate read-only existence check, since `updateUser` writes. The tests don't depend on the order.

**Minor, left as is**
- A non-string `name` such as `123` gets "name and email are required", which is slightly misleading. It is cosmetic.
- Malformed JSON returns 400 through Express's default HTML error page, because `server.js` has no error handler. POST behaves the same, so it is outside this change.
- The email check is deliberately loose, and there is no uniqueness check. POST has none either.

**Confirmed fine**
- Blank, non-string, missing and array bodies return 400 without crashing.
- An unknown or non-numeric id returns 404 with the same message as GET.
- Values are trimmed, a later GET shows the update, and all data access goes through `store.updateUser`.
