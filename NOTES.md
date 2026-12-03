# NOTES — Update a user (PUT /users/:id)

## The plan I approved
Before writing any code, I had Claude read the repo and the provided tests, then propose a plan. The plan had three parts:
1. Add `updateUser(id, { name, email })` to `db/store.js`. It returns the updated user, or `undefined` if the id doesn't exist, following the same pattern as `getUserById`.
2. Add `PUT /:id` to `routes/users.js`. It validates the body first. Both fields must be non-empty strings, and email must contain `@`, or it returns 400 with a clear error. It returns 404 `{ "error": "User not found" }` for an unknown or non-numeric id, the same as `GET /users/:id`, and 200 with the updated user on success. Only `name` and `email` are read from the body, so the id can't be overwritten.
3. Write NOTES.md last.

I approved it as written. One option was to drop the email-format check and only require the fields to be present, but I kept the check because the task asks to reject *invalid* fields, not just missing ones.

## Model choice
I used **Claude Opus 5.5**. The feature is small, so a faster model such as Sonnet could have written the code. I chose the stronger model because most of the value here is in planning and in the review: spotting edge cases such as a non-numeric id, blank strings, malformed JSON, or someone trying to change the id through the body. The extra cost is negligible for a change this size.

## How I split the commits
1. **Add updateUser helper to the in-memory store**: data access only, with no HTTP behaviour.
2. **Add PUT /users/:id endpoint with validation and 404**: the route, its validation and the not-found handling. The provided update-user tests went green with this commit.
3. **Add NOTES.md**: this write-up.

I split it this way so each commit is one layer and can be read and reverted on its own: storage first, then the HTTP endpoint that uses it, then documentation. The plan allowed for a separate commit with fixes from the review, but the review didn't turn up anything that needed changing, so there isn't one.

## What the review caught or confirmed
Before opening the PR I had Claude review the diff and probe the endpoint with real requests, beyond what the tests cover:
- **Confirmed fine:** a missing name or email, an empty body, blank or whitespace-only strings, a non-string name, and an email without `@` all return 400 with a clear message. An unknown id (`9999`), a non-numeric id (`abc`) and a non-integer id (`1.5`) all return 404, with no crash. Sending `id` in the body does not change the user's id. Padded values are trimmed. The update persists, so a later `GET /users/:id` returns the new data.
- **Noted, not changed (outside this feature):** malformed JSON returns Express's default HTML 400 page rather than a JSON error. This applies to every route, including the existing POST, so fixing it belongs in a separate app-wide change. Email uniqueness isn't enforced, and POST doesn't enforce it either. The email check is deliberately basic (it only requires an `@`).

`npm test` and `npm run lint` both pass.
