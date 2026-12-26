# Notes: update a user

## Plan

Claude wrote the plan in plan mode before any code existed:

- `db/store.js`: an `updateUser` helper that returns `undefined` when the id does not exist.
- `routes/users.js`: `PUT /users/:id`, which checks the id first (404), then the fields (400), then updates (200).
- Commits, a self-review, and a pull request to the course repo.

It covered the not-found and invalid-input cases that the tests expect. One thing changed before approval: the 400 message. The plan reused "name and email are required" from `POST`, but that is misleading when the caller sends `"name": 5`. It now says "name and email must be non-empty strings".

## Model

Sonnet wrote the plan and did the review. The change is small and follows a pattern already in the repo, so it did not need a larger model for that. Opus wrote the code, because that session was already open for the rest of the course work. Sonnet would have been enough for this too.

## Commits

1. The store helper.
2. The endpoint, which turns the update-user tests green.
3. This file.

The helper comes first because the route depends on it, so the app works after every commit. The notes come last because they describe the review.

## Review

Claude reviewed the branch by reading it, and I checked its findings by calling the running API.

**Already fine:** an unknown or non-numeric id returns 404. A missing body, a missing field, a blank string, a number, or an array returns 400. An `id` sent in the body is ignored.

**Fixed after the pull request review:** the route read `req.body` without checking that it exists. In this app a request with no body already returned 400, because the Express 4 JSON parser sets an empty body. Without that parser the route returned 500. It now treats an absent body as missing fields.

**Real, but left as is.** `POST` has the same gaps, so fixing only `PUT` would make the two disagree:

- An email without `@` is accepted, and so is an email that another user already has.
- Spaces around a name are stored.

**Real, already on `main`:**

- `POST /users` accepts a number as the name and a blank email. `PUT` is stricter.
- Invalid JSON returns Express's HTML error page instead of a JSON error.
- `/users/0x1` is read as id 1. `GET` parses ids the same way.

The first follow-up should be shared validation for `POST` and `PUT`.
