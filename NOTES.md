# Notes: update-user endpoint

## Plan

The approved plan was to add an `updateUser` helper to `db/store.js` and a `PUT /users/:id` route that uses it. The route validates first (400), then looks up the user (404), then returns the updated user (200). Email format is not checked, matching `POST /users`, and the existing routes are unchanged. Claude wrote the plan in plan mode, and I approved it without edits.

## Model

Claude Opus 5.6, the model already active in the session. The change is small and follows an existing pattern, so a lighter model would probably have been enough. I kept one model for planning, building and review.

## Commits

1. The store helper, which stands on its own.
2. The route with its validation and not-found handling, which depends on the helper.
3. The error message fix that came out of the review, kept separate so the reason for it is visible.
4. These notes.

Each commit holds one logical change and can be understood without opening the diff.

## Review

Claude reviewed the diff and sent requests for the edge cases.

- **Fixed:** a field with the wrong type (such as `"name": 5`) was rejected with "name and email are required", which is misleading. The message now also says they must be non-empty strings.
- **Confirmed fine:** missing, empty and whitespace-only fields, an array body and a request without a body all return 400 and leave the user unchanged. Unknown and non-numeric ids return 404. Extra fields such as `id` in the body are ignored.
- **Left alone:** `POST /users` only checks that the fields are truthy, so it is less strict than `PUT`. Changing it is outside this task.
