# Notes: PUT /users/:id

## Plan
I planned in read-only plan mode first. The plan added `updateUser` to `db/store.js` and a `PUT /:id` route in `routes/users.js`. The route requires non-blank string `name` and `email`, checks the email format, and returns 404 for an unknown id. I approved it as written, with no edits.

## Model
Planning ran on Opus 5.5 and the implementation on Sonnet 5.5. The change is small and follows an existing pattern, so a faster model was enough once the plan was fixed.

## Commits
1. Store helper (`updateUser`). It has no HTTP concerns and can be understood and reverted on its own.
2. The route with validation and 404 handling, which depends on the helper.
3. This file.

## Review
I probed the endpoint directly with edge cases:
- Blank, non-string and missing fields return 400.
- A malformed email returns 400.
- A non-numeric or fractional id (`abc`, `1.5`) returns 404.
- A request with no body returns 400 instead of crashing.
- A later `GET` shows the update.

One behaviour to be aware of: the body is validated before the id lookup, so an invalid body sent to an unknown id returns 400, not 404. I kept that on purpose, and the tests don't depend on the order.
