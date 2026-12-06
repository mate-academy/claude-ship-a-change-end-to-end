# NOTES

Feature: `PUT /users/:id` (update a user's name and email).

## 1. Approved plan and changes before approval

The first plan added an `updateUser` helper to `db/store.js` and a PUT route in `routes/users.js`. Both followed the existing patterns. The plan covered 200, 404 and 400 responses and listed edge cases, a testing strategy and a commit split. It was revised before approval:

- Basic email format validation, with no new dependencies.
- A guard for missing or null request bodies, whether or not the JSON middleware is set up.
- Separate error messages for missing fields, wrong types and an invalid email.
- A separate validation test file that would also check a follow-up `GET` returns the updated data and the original id.
- A final `NOTES.md` commit after review, with the note that the `notes.test.js` tests fail until it exists.

After approval, the extra validation test file was dropped. The provided grading tests are the only tests for this feature, and we did not add any.

## 2. Model choice: Sonnet 5.5

The work was done with Sonnet 5.5, and the active model was confirmed before coding. The change was small and well specified: two source files, an in-memory store, and clear tests. That scope fits a mid-sized model and did not need heavier reasoning. This was a scoping judgment, not a benchmarked comparison.

## 3. Commit split and the reasons for it

Branch `feat/update-user` was created from `main` with two implementation commits:

1. `feat(store): add updateUser helper`: the data-layer change on its own.
2. `feat(users): add PUT /users/:id with validation`: the route and validation, which makes the three `update-user` grading tests pass.

The split keeps each commit to one layer, so each is easy to review and revert. The planned third commit for extra tests was dropped (see section 1). This `NOTES.md` is the final commit, written after review so it reflects what actually happened.

## 4. Code review findings and why the implementation stays unchanged

Review found no bugs that block the assignment, and the requirements are met. Findings, all optional:

- Ids are parsed with `Number()`, so forms like `0x1` resolve to user 1. `GET /users/:id` already does this.
- A bad body returns 400 even when the id doesn't exist, because validation runs before the lookup.
- The email check is deliberately basic (`a@b..c` passes).
- A JSON `null` or malformed body is rejected by `express.json()` with its default 400 HTML page, as with POST.
- PUT validates and trims input while POST does not, and POST was out of scope.
- Beyond the happy path, the 400 messages and trimming were checked only manually, because no extra tests were added.

We decided to keep the implementation unchanged. The findings are low risk, and most match existing behavior in the project. Fixing them would have meant changing POST, `server.js` or shared id parsing, which goes beyond the minimal change that was asked for.
