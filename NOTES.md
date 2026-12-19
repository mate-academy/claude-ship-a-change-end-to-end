 
 Here is Claude's plan I approved and I did not edit anything before approving:
X╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌
 Plan: add PUT /users/:id (update a user)

 Context

 tests/update-user.test.js is red because no update route exists. The project needs PUT /users/:id to:
 - update an existing user,
 - reject missing or invalid input with a 400 and a clear error,
 - return 404 for an unknown id,
 - read and write data only through db/store.js, like the existing routes.

 Turning the provided tests green (without editing them) is the definition of done.

 What the tests expect:
 - Valid {name, email} on a freshly POSTed user → 200, and the body has the new values.
 - Unknown id 9999 with a valid body → 404.
 ╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌

I chose Opus for planning and Sonnet for implementing. Opus is better suited for more complex tasks such as planning a feature, but consumes more tokens. Sonnet was a good compromise for a quality implementation and it is also the default for non-planning tasks in the plan mode - the task was relatively small and I did not try to save every possible token by using Haiku.

The very first commit added CLAUDE.md. Thereafter I split feature commits by layer so that each commit stands alone and can be reverted independently: the second commit implements an updateUser function in the store and the third commit implements the API route that depends on the updateUser function.

The review confirmed that the not-found path and the core validation work as intended: blank, non-string and missing fields return 400, an unknown id returns 404, and a missing body does not crash the server. It also surfaced a few weaknesses:

- The email check is permissive. It accepts `a@b`, which is not a realistic email address.
- `POST /users` is inconsistent with the update endpoint: it neither validates nor trims its input, so it can create a user that `PUT /users/:id` would reject.
- Id parsing is loose. Because `Number()` is permissive, `0x01` and `1.0` both resolve to user 1.
- The provided tests do not cover the input validation, such as blank values, wrong types, or invalid emails.