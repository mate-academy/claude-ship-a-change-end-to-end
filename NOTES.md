# Notes: PUT /users/:id

## The plan I approved
The plan added `updateUser(id, { name, email })` to `db/store.js` and a `PUT /users/:id` route in `routes/users.js` that goes through it. The route validates the body first (400 if name or email is missing, 400 if either is not a non-blank string) and then returns 404 for an unknown id, otherwise 200 with the updated user. I did not edit the plan before approving it: I answered "yes" to it and to its two defaults, which were no email-format check and no extra test file.

## Model choice
I used Sonnet. This is a small, well-defined feature: one route, one store function, and the tests were already written, so a faster model was enough and I could check the result by running `npm test`.

## Commit split
There are three commits, one per layer. First, `updateUser` in the store. Second, the PUT route with validation and 404 handling, which is the commit that turned `tests/update-user.test.js` green. Third, this `NOTES.md`, which makes the whole suite pass. Keeping data access and the HTTP route in separate commits means each one can be reviewed or reverted on its own.

## What review caught
The review found no blocking problems. I ran edge cases against the app: no body, a text body, a non-numeric id, a numeric name, a blank name, and an array body. All returned the expected 400 or 404 with no crashes. It confirmed that validating before the lookup means a bad body sent to an unknown id returns 400, as planned. It also noted three minor points that I left as they are: a falsy value like `name: 0` gets the "required" message instead of the "must be strings" one, values are stored without trimming, and there is no email-format check. POST behaves the same way on the last two.
