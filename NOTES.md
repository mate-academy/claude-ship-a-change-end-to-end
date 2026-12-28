# Notes: update-user endpoint

## Plan

The plan was to add an `updateUser` helper to `db/store.js`, then a
`PUT /users/:id` route that returns 400 for missing or invalid fields, 404 for
an unknown user, and 200 with the updated user. I approved it without edits.
Email format is not checked, because `POST /users` does not check it either.

## Model

The work was done with Claude Opus 5.6, the model already selected in the
Claude app. The change is small, so a lighter model would probably have been
enough too.

## Commits

One logical change per commit: the store helper, then the route that uses it,
then these notes. Each commit can be read on its own, and the helper comes
first so the route never refers to something that does not exist yet.

## Review

Claude reviewed the change and sent requests to a running server. This
confirmed that whitespace-only names, non-string values and an empty body
return 400, a non-numeric id returns 404, and an `id` in the body cannot
overwrite the user's id. No fixes were needed.

One difference remains: `PUT` is stricter than `POST`, which still accepts
non-string or whitespace-only values. `POST` was left alone as out of scope.
