# Notes: `PUT /users/:id`

## Plan

The approved plan had two code changes:

- an `updateUser` helper in `db/store.js` that returns `undefined` for an unknown id, as `getUserById` does
- a `PUT /users/:id` route that returns 400 unless `name` and `email` are both non-empty strings, 404 if the user doesn't exist, and 200 with the updated user otherwise

Validation runs before the lookup, so a bad body gets a 400 even for an unknown id. `POST /users` was explicitly left unchanged. I approved the plan without edits.

## Model

I planned on Opus 5.5 and built and reviewed on Sonnet 5.5. This is a small, well-specified change with tests already written, so Sonnet was enough.

## Commit split

1. The store helper
2. The route and its validation, which turns the update-user tests green
3. These notes

Data access and HTTP behaviour are separate commits, so each can be read and reverted on its own terms (the route depends on the helper).

## Review

Claude reviewed the diff and sent edge-case requests to the app. No bugs were found in the new code, so there is no fix commit.

Confirmed fine:

- non-numeric and decimal ids return 404
- missing, blank, non-string and non-JSON bodies return 400
- an update persists to a later `GET`
- extra fields such as `id` are ignored

Noticed and deliberately left alone:

- Values are stored as sent, without trimming, and the email format isn't checked. Neither was required, and `POST` doesn't do either.
- Ids such as `0x1` resolve to user 1 because of `Number()`. `GET` behaves the same way.
- Malformed JSON (and a bare `null` body) gets Express's default HTML 400 page instead of a JSON error. This applies to the whole app.
- `POST /users` accepts non-string values such as `name: 123`. This is worth a separate change.
