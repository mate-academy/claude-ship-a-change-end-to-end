# Notes: PUT /users/:id

## Plan
I planned in plan mode and approved the plan without edits. It covered a
`store.updateUser` helper, a `PUT /users/:id` route requiring both `name` and
`email`, trimming and a simple email shape check, 400 before 404, extra
edge-case tests, and one commit per logical change.

## Model
Claude Sonnet 5.6 for planning, implementation and review. The change is small
and follows the existing routes.

## Commits
Store helper, then route and validation, then edge-case tests, then the review
fix, then these notes. The data layer, HTTP behaviour and tests can each be
reviewed on their own, and the fix stays visible.

## Review
The review found that the email pattern slowed down badly on huge input: a
100,000-character value blocked the server for about 6 seconds. Emails over
254 characters are now rejected before the pattern runs, with a test.

Known limits left as they are: duplicate emails are allowed, `POST /users` has
weaker validation than `PUT`, and ids such as `1.0` or `0x1` resolve to user 1,
as they already do for `GET`.
