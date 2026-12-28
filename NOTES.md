# Notes: update a user endpoint

## Plan

The plan was to add an `updateUser` helper to `db/store.js` and a `PUT /users/:id` route to `routes/users.js`. The route returns 400 when `name` or `email` is missing, blank or not a string, 404 for an unknown id, and 200 with the updated user otherwise. The test files and the existing `POST` validation were out of scope.

I approved the plan without edits. Two alternatives were considered and not chosen: adding an email format check, and copying `POST`'s looser check that only looks at whether the fields are present.

## Model

I chose Claude Opus 5.6 for stronger planning and review of edge cases, even though the feature is small.

## Commits

1. The store helper, because it is the data-access layer and makes sense on its own.
2. The route with its validation and not-found response, which builds on the helper.
3. These notes, kept apart from the code.

Each commit can be read and reviewed separately, and none of them breaks the tests that passed before.

## Review

Claude reviewed the change before it was pushed and found no bugs that needed fixing. Running requests against the endpoint confirmed that:

- unknown and non-numeric ids return 404 instead of crashing
- missing, blank and non-string fields, an empty body and malformed JSON all return 400
- extra fields such as `id` or `role` in the body are ignored

It also noted two behaviours that were left as they are:

- `PUT` is stricter than `POST`, which still accepts blank or non-string values.
- Neither endpoint checks that the email looks like a real address.
