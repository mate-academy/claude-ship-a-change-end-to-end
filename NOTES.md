# Notes

**Plan.** The approved plan had three steps: add an `updateUser` helper to `db/store.js`, add `PUT /users/:id` in `routes/users.js`, and write these notes. The route validates `name` and `email` first (400), then looks up the user (404), then returns 200. I didn't edit the plan before approving it, because the change is small and matched the tests.

**Model.** I used Claude Sonnet 5.5. The feature is small and follows an existing pattern, so a faster model was enough and a larger one wouldn't have added anything.

**Commits.** I made three commits: the store helper, the route, and these notes. Each does one thing and can be reverted on its own. The helper goes first because the route depends on it.

**Review.** The review confirmed that validation runs before the lookup, so a bad body on an unknown id returns 400. It also checked that a missing body is handled (`req.body || {}`) and that non-string or whitespace-only values are rejected, which is stricter than the existing POST check. The 404 path returns a clean JSON error instead of crashing.
