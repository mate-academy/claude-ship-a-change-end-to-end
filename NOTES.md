# Notes

## Plan

The task was to add PUT /users/:id, which updates an existing user. The tests/update-user.test.js file already failed and had to pass without being edited. It expected a 200 with the updated name and email, a 404 for an unknown id, and a 400 when a field is missing.

The plan had two code changes:

- db/store.js: add an updateUser(id, { name, email }) helper that finds the user the same way getUserById does. It returns undefined if the user doesn't exist, so the route can respond with a 404. Otherwise it updates the name and email and returns the user. This keeps all data access in the store, as the task required.
- routes/users.js: add a PUT /:id handler that validates the input first. Both name and email had to be non-empty strings, and the email had to contain an @ (this was later tightened to a full format check; see Review). Bad input gets a 400 with a clear error message. Then it calls store.updateUser, returns a 404 User not found if nothing comes back, and otherwise returns the updated user with a 200.

PUT replaces the whole record, so both fields are required. Partial updates would be a PATCH, which was out of scope.

I used OPUSPLAN to come up with the plan and gave it the general instructions. When Claude came back with suggestions, the plan was good.

Yes, I edited the plan before approving it. The first version had no git steps, so I rejected it and asked for the `feature/update_user` branch, one commit per file with clear explanations, and a test run at the end. Claude added those as a "Git workflow" section and I approved the revised plan.

## Model choice
I chose Opus to plan and then Sonnet to execute, because Opus is more involved in the creation of context and Sonnet is suitable for executing the coding based on a good plan.

## Commit split
I asked for one commit per file, for order's sake. After everything was done, I asked it to run the tests.

## Review
My own review found no functional bugs, but it flagged that the email check only looked for an `@` and that PUT validates more strictly than POST. The pull request review then showed that this check accepted malformed addresses such as `user@` and `@example.com`. I fixed it by validating the email format (`local@domain.tld`) and added tests in `tests/update-user-email.test.js` that cover those cases. PUT is still stricter than POST, which I left unchanged because it was outside this task.
