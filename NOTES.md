Plan: add an endpoint to the 'users' route to update a user, specifiying the id of the user in the url. The endpoint should accept a PUT body with the values to be updated. Add the necessary handler to the data store. Handle any cases such as user not found, or invalid input. Both name and email will be required, and the endpoint should accept duplicate users, as the create endpoint does not prevent this.

I decided to use the Sonnet model for creating the plan, as this seemed to be a little above a well defined task, and needed a little extra consideration than the Haiku model.

# Plan: PUT /users/:id endpoint

## Context
- Express app; routes in `routes/users.js`, in-memory store in `db/store.js`.
- `tests/update-user.test.js` already defines the expected behaviour. Don't edit it.
- Tests cover: 200 on update, 404 for unknown id, 400 for a missing field.

## Store (`db/store.js`)
- Add `updateUser(id, { name, email })`.
- Find the user by id. Return `undefined` if not found.
- Replace `name` and `email` on the stored object and return it.
- Export it with the other helpers.

## Route (`routes/users.js`)
- Add `router.put("/:id", ...)`, placed after the GET and POST handlers.
- Parse the id with `Number(req.params.id)`, as the GET handler does.
- Check the body before touching the store.

## Validation
- Both `name` and `email` are required. PUT is a full replacement.
- Return 400 `{ error: "name and email are required" }` if either is missing.
- Also return 400 if either is not a non-empty string.
- Handle an undefined `req.body` safely, so a missing JSON body gives 400 and not a crash.
- Return 400 for a non-numeric or non-integer id.
- Do the 400 check before the 404 lookup. The missing-field test uses an existing id, so both orders pass.
- Duplicates are allowed. No uniqueness check on name or email, matching the create endpoint.

## Responses
- 200 with the updated user.
- 404 `{ error: "User not found" }`, matching the GET handler.
- 400 with an error message.

## Verification
- Run `npm test` and confirm all three new tests pass.
- Confirm the existing users and notes tests still pass.
- Run the linter (`.eslintrc.json`) and fix any warnings.
- Optionally try the endpoint with curl against a running server.

## Docs and delivery
- Add the new endpoint to the README's API section, if there is one.
- Commit on a feature branch, not directly on main.
- Open a PR once the tests are green. CI is in `ci.yml`.


The plan created looks ideal, so I decided to let Claude implement it. Once completed, I ran npm test.


