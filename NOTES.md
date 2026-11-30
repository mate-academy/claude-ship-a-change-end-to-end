# NOTES

## Plan

I read `tests/update-user.test.js`, `routes/users.js` and `db/store.js` first. The plan was: add `updateUser(id, { name, email })` to `db/store.js` so the route never touches the users array directly, then add `PUT /users/:id` to `routes/users.js`, then write these notes. The route validates the body first and answers 400, then looks the user up and answers 404 when it does not exist, then returns the updated user. I did not use an interactive plan mode with a separate approval step, so nothing was edited between plan and build.

## Model

I used Claude Sonnet 5.5. The feature is small and follows an existing pattern, so a mid-size model is enough; a larger model would cost more without changing the result.

## Commits

Three commits, one logical change each: the store helper, the route with validation and the not-found response, and these notes. The store change comes first because the route depends on it, and each message explains why the change was made, not only what changed.

## Review

I re-read the diff for bugs and edge cases. It caught that `req.body` can be undefined, so the route reads it with a fallback and answers 400 instead of crashing. It confirmed that a non-numeric id like `abc` becomes `NaN`, finds no user and gets a 404, the same as `GET /users/:id`. Rejected updates leave the stored user untouched. I could not run `npm test` locally because `express` and `supertest` could not be installed in my environment, so I checked the route handlers with a stubbed Router instead. The real run is the CI on the pull request.
