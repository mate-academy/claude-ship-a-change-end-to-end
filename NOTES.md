# Notes: `PUT /users/:id`

## Plan
The plan added an `updateUser` helper to `db/store.js` and a `PUT /users/:id` route: 404 for an unknown id, 400 for missing or invalid fields, 200 with the updated user. Before approving I made two choices: check the basic email format (not just that it is present), and take the work through to a pull request. I approved the written plan without further edits.

## Model
Claude Sonnet 5.6. The change is small and well specified, with tests already provided.

## Commits
1. Store helper.
2. Route, with tests for invalid input.
3. Fix for a problem found in review.
4. These notes.

The store and route are separate so that data access can be reviewed apart from HTTP behaviour. The review fix has its own commit so that it stays visible.

## Review
- **Fixed:** the first email pattern backtracked heavily. A crafted 99,000-character address blocked the server for about 10 seconds. The new pattern takes about 1 ms and also rejects empty domain labels such as `a@b..co`.
- **Confirmed by requests to a running server:** updates are stored; unknown and non-numeric ids give 404; missing body, wrong content type and bad fields give 400.
- **Left as is:** ids such as `1.0` or `0x1` resolve to user 1, as with `GET /users/:id`. `POST /users` does not check email format, duplicate emails are allowed, and malformed JSON gets Express's default HTML 400.
