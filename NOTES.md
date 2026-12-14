# NOTES — `PUT /users/:id`

## What was in the plan you approved, and did you edit anything before approving?
The plan added an `updateUser(id, { name, email })` helper to `db/store.js` that reuses `getUserById` and returns `undefined` for an unknown id. It also added a `PUT /:id` route in `routes/users.js`, in the same style as `GET /:id` and `POST /`. The route returns 400 if a field is missing, 404 if the user doesn't exist, and 200 with the updated user otherwise. I approved it without edits, because it touched the right files and covered all three cases the tests check.

## Which model did you choose, and why?
I chose Sonnet 5.5. The change is small and fully specified, it copies patterns already in the file, and the provided tests define "done", so a faster, cheaper model is enough. In practice this session ran on Opus 5.5, because I didn't switch with `/model`. It worked fine, but it was more model than the task needed.

## How did you split your commits, and why that way?
There are four commits: the store helper, the route, a validation fix from the review, and this file. Each one is a single logical change (data layer, HTTP layer, review fix, docs), so each can be read, tested and reverted on its own.

## What did your review catch — or confirm was already fine?
It confirmed that a non-numeric id (`/users/abc`) returns 404 without crashing, and that a missing or empty body returns 400. It caught one real problem: `{ "name": 123, "email": true }` was accepted and saved. PUT now needs both fields to be non-empty strings. `POST /users` has the same gap. I left it for a follow-up, because it is outside this change.
