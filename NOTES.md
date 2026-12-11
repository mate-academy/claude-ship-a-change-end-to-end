# Notes: `PUT /users/:id`

## The plan
I planned this in plan mode first. The plan was:
1. Add an `updateUser(id, { name, email })` helper to `db/store.js`, following the same pattern as `createUser` and `getUserById`.
2. Add a `PUT /users/:id` route to `routes/users.js`. It checks the input, then calls the store and returns 200, 400 or 404.
3. Review the changes, write this file and open a PR against the upstream course repo, not my fork.

The plan already covered the right files and the cases the tests check: update returns 200, unknown id returns 404, missing field returns 400. I approved it without changes. The plan made one choice beyond the tests: validation is stricter than in `POST`, so empty, whitespace-only and non-string values are rejected too, not only missing ones.

## Model
I used Claude Opus 5.5. The feature is small. I wanted the strongest model for the parts the tests don't check: planning, edge cases in the review and the PR description. Cost and speed don't matter much for a change this size.

## Commits
There are three commits, one logical change each:
1. `Add updateUser helper to the in-memory store`: data access only.
2. `Add PUT /users/:id endpoint with validation and 404 handling`: the HTTP layer. It makes the update-user tests pass.
3. `Add NOTES.md ...`: this write-up.

The store commit goes first because the route depends on it, so every commit leaves the repo in a working state. Keeping data access apart from the route also makes each diff easy to review.

## Review
Before pushing, I reviewed the diff and tried the edge cases that the provided tests don't cover:
- a non-numeric id (`/users/abc`) returns 404, without crashing;
- whitespace-only, numeric or array bodies return 400;
- an `id` in the body is ignored, so the user's id can't be changed;
- a body that isn't valid JSON returns 400.

The review found no bugs in the new code. I noted two things and left them as they are:
- A body that isn't valid JSON gets Express's default HTML error and a logged stack trace. That is how the whole app already behaves, so changing it is out of scope for this PR.
- Validation runs before the user lookup, so an invalid body sent to an unknown id returns 400, not 404. I kept this on purpose: the request is invalid whatever the id.
