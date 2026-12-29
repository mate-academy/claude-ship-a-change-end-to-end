# Notes: update-user endpoint

## The plan

The plan added an `updateUser` helper in `db/store.js` and a `PUT /users/:id` route in `routes/users.js`: 404 for an unknown user, and 400 for a missing, blank or badly formed field. Both `name` and `email` are required because PUT replaces them. I approved it without edits.

## Model

Claude Sonnet 5.6. It was already selected and is enough for a small feature that follows the existing routes.

## Commits

One logical change each: the store helper, then the route that uses it, then these notes. The data access can be read on its own, separately from the request handling.

## Review

I asked Claude to review its changes. It found no bugs against the plan, and the not-found path and validation behaved as intended.

It did flag that invalid JSON returns an HTML error page with a stack trace showing server file paths (Express's default outside production mode). `POST /users` does the same, so I left it out of this change and mentioned it in the pull request.

Also left as they are: duplicate emails are allowed, `POST` does not check the email format or trim spaces, and IDs such as `1.0` are read as `1`.
