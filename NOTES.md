# Notes: update a user (`PUT /users/:id`)

## What was in the plan, and did I edit it before approving?

The plan added `updateUser(id, { name, email })` to `db/store.js` and a
`PUT /users/:id` route in `routes/users.js`. The route returns 200 with the
updated user, 404 for an unknown id, and 400 with a specific message for
missing, blank, non-string or malformed fields. It proposed separate commits
for the store and the route, plus an optional README update. I approved it
without edits.

## Which model, and why?

Sonnet 5.5 for the planning, review and refactor; Haiku 5.5 was active while
the first version of the endpoint code was written. This is a small change with
tests already written and an existing pattern to follow, so it did not call for
a larger model.

## How were the commits split, and why?

1. Add the `updateUser` store helper.
2. Add the `PUT /users/:id` endpoint with validation.
3. Share the input validation between POST and PUT (from the review).

Data access, the endpoint and the review fix are each one logical change, so
each can be read on its own. The optional README commit was skipped because the
README is the course brief, not API documentation.

## What did the review catch or confirm?

It caught that PUT validated more strictly than POST, so POST could create a
user that PUT would reject. Fixed with a shared `validateUserInput` helper. As a
result, POST now rejects invalid values it used to accept and trims input.

It confirmed that unknown and non-numeric ids return 404, and that the request
body cannot change a user's id.

Left as is: ids such as `0x1` are read as `1` (GET does the same), an invalid
body gets 400 even for an unknown id, emails need not be unique, there are no
length limits, and malformed JSON gets Express's default error page.
