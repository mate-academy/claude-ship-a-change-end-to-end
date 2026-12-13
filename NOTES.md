# Notes: PUT /users/:id

## Plan

The goal was to add an endpoint that updates an existing user. I planned it first, in read-only plan mode, and only started coding after the plan was approved.

**Was the plan edited before approval?** Yes, once. The first version was presented and I was asked to revise it before approving. The request was to cover the 400 validation response and the 404 not-found response explicitly, and to confirm the existing tests would stay unchanged. I expanded the plan with a separate section for each response and a section on the tests, and the revised plan was the one approved. The technical approach (two files, same validation rule as POST, 400 before 404) did not change in that edit. The one later change to the plan came from the mentor's review (see Mentor review).

The approach touches two files and adds no new packages:

- **`db/store.js`** gets a new `updateUser(id, { name, email })` function. The store had no update function before. It reuses the existing `getUserById`. If no user has that id, it returns `undefined`. Otherwise it replaces the user's name and email and returns the updated user.
- **`routes/users.js`** gets a new `PUT /users/:id` route that follows the style of the existing POST and GET routes:
  1. Convert the id from the URL to a number.
  2. **Validate the input.** Both `name` and `email` must be strings that are not empty and not only whitespace. If either is missing, empty, whitespace-only, or not a string (for example a number), respond with **400** and `{"error":"name and email are required"}`. The check runs before the user lookup, so a bad body returns 400 even for an id that does not exist.
  3. **Look up and update the user** through `store.updateUser`. All data access goes through `db/store.js`.
  4. If the store returns nothing, respond with **404** and `{"error":"User not found"}`, the same message GET uses.
  5. Otherwise respond with **200** and the updated user.

I did not add an email format check, because it was outside the requirements. The type check was added after the mentor's review. Only the PUT route has it. The existing POST route still only checks that the values are truthy, and I left it alone so that no unrelated behavior changed.

## Model

Claude Sonnet 5.5 (`claude-sonnet-5-5`) was selected for the implementation. The model was chosen by the project owner before implementation started, after the plan was approved.

It fits this task for factual reasons. The change is small: two files in a tiny Express app with an in-memory store. The requirements are precise (exact status codes, exact error text), and a ready-made test file defines the expected behavior. That is well-defined work where a mid-size model is enough, and the tests and lint check the result either way.

## Commit split

The original implementation was split into two commits on the branch `feature/update-user`:

1. **Feature implementation:** `db/store.js` and `routes/users.js`.
2. **Project notes:** `NOTES.md`.

They are separate because they are different kinds of change. The first changes how the application behaves. The second only adds documentation and cannot break anything. Keeping them apart makes review easier:

- A reviewer can read the first commit alone and see only the code that affects behavior (two files, about 30 lines), without notes mixed in.
- The first commit is a complete working feature. It can be checked, reverted or cherry-picked without the notes.
- Notes can be corrected or rewritten later without touching the code history.

No test files are part of either commit. They were not modified.

The validation and documentation updates were recorded in separate follow-up commits.

## Review findings

The first full `npm test` run after the implementation passed all three tests in `tests/update-user.test.js` and all the existing application tests (health, list users, get user, create user). Two tests in `tests/notes.test.js` failed, because `NOTES.md` did not exist yet. My plan had missed that this file was required. This was identified during the test review, and this file is the fix.

Lint (`npm run lint`) reported no problems, and `git diff --stat main -- tests/` showed that no test files had changed.

## Mentor review

The mentor requested changes on the pull request. The input validation on PUT only checked that `name` and `email` were truthy, so a value such as the number `123` was accepted and stored. The route now requires both to be strings that are not empty and not only whitespace (checked with `trim()`). Anything else returns the same **400** and `{"error":"name and email are required"}`. The successful update (200) and the not-found (404) behavior are unchanged.

Following a further correction, values made only of spaces are also rejected. Surrounding spaces in an otherwise valid value are kept as sent, because the route checks the value but does not rewrite it.
