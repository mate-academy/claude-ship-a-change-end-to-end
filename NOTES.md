# NOTES

## Plan
Claude's plan added an `updateUser` helper in `db/store.js` and a `PUT /users/:id` route in `routes/users.js`: validate first (400), then look up the user (404), then return the updated user (200). Before approving, I changed two things: reject `name` or `email` that are not non-empty strings, and split the work into two commits (store helper, then route).

## Model
I chose Sonnet 5.5. The task is small and the plan was already reviewed, so it needed careful execution rather than deep reasoning.

## Commits
One logical change per commit: first the store helper, then the route, then the trimming fix from the review. Each commit can be understood on its own and the tests ran after each one.

## Review
Claude's review found six points. I fixed one that belonged to this change: `name` and `email` were saved with surrounding spaces, so they are now trimmed. The others (malformed JSON handling, email format, odd ids like `1.0`, different validation in POST, missing tests for the new checks) already exist in the codebase or are outside this task, so I left them for separate changes.