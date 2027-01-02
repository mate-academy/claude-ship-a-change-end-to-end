# Notes: `PUT /users/:id`

## What was in the plan, and did you edit it?

The plan added an `updateUser` helper in `db/store.js` and a `PUT /users/:id` route that returns 200 with the updated user, 400 when `name` or `email` is missing, blank or not a string, and 404 for an unknown or non-numeric id. Input is validated before the lookup, both fields are required, and `POST /users` stays unchanged. I approved the technical content without edits; my one added instruction was that Sonnet do the implementation.

## Which model, and why?

Opus 5.6 did the planning, and implementation was delegated to Sonnet at my request. The change is small and well specified by the plan and the provided tests.

## How were the commits split?

Three commits: the store helper, then the route that uses it, then these notes. The data change and the HTTP behaviour can each be read on their own, and the notes came last so they describe what actually happened.

## What did the review catch or confirm?

The review found no bugs that needed a fix. Curl checks confirmed the update, each 400 and 404 case, and that an `id` in the body is ignored. It noted two existing behaviours left as they are: ids such as `0x2` are read as numbers, as in `GET /users/:id`, and malformed JSON gets Express's default error page instead of an `{ error }` body.
