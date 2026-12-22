# Notes

## Plan

The plan covered two existing files: adding an `update` helper in `db/store.js` and implementing the `PUT /users/:id` route in `routes/users.js` while leaving `tests/update-user.test.js` untouched. I kept the plan focused on input validation (returning `400` when required fields are missing or invalid), returning `404` when a user ID does not exist, and returning `200` with the updated user object.

## Model choice

I used Claude Sonnet for this change because it is a well-scoped Express endpoint with clear existing conventions and automated tests, making Sonnet fast, accurate, and cost-effective without needing a heavier model.

## Commit split

I split the work into logical commits:
1. Data access helper in `db/store.js`
2. `PUT /users/:id` route handler and validation in `routes/users.js`
3. Documentation in `NOTES.md`

This keeps each commit small, readable, and easy to review on its own.

## Review

The self-review confirmed that the handler checks for missing/invalid input before updating, handles unknown IDs cleanly with a `404` response instead of crashing, goes through `db/store.js` following the existing repository pattern, and leaves `tests/update-user.test.js` unmodified.
