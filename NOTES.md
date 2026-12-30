# Notes: `PUT /users/:id`

## Plan
Add `updateUser` to `db/store.js`, add the route to `routes/users.js`, then write these notes.
The route returns 404 for an unknown ID, 400 for missing or invalid fields, and 200 with the
updated user. `name` and `email` are both required, trimmed strings, and `email` gets a basic
shape check. The ID is never changed. The plan was approved without edits.

## Model
Claude Sonnet 5.6. The change is small and well specified by the existing tests and code, so
this model was enough for it.

## Commit split
1. Store helper (data access).
2. Route and validation (HTTP behavior).
3. Review fix: email length cap.
4. Review fix: clearer error message.
5. These notes.

Each commit is one change that can be read and reverted on its own.

## Review
- Found: the email pattern backtracked badly on crafted input. A request of about 90 KB
  blocked the server for about 6.5 s. Emails over 254 characters are now rejected first.
- Found: a non-string field was answered with "name and email are required". The message now
  says both must be non-empty strings.
- Checked with a temporary script (not committed): ID preserved, `id` in the body ignored,
  invalid and non-JSON bodies rejected, non-numeric and unknown IDs return 404, and the user
  is unchanged after a rejected request.

## Known limits
- `POST /users` is unchanged and still accepts non-strings and malformed emails.
- Duplicate emails are allowed.
- Malformed JSON gets Express's default HTML 400 response.
