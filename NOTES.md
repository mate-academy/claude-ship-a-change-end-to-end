# Notes on shipping the user update

## Plan
Keep the change small: put HTTP validation in the users route and the in-memory update in the store. Confirm a successful update, 400 for invalid input, and 404 for an unknown user. The plan also called for keeping the existing tests intact and checking that updating a user never changes its ID.

## Model
I used Codex to implement and verify this change rather than claiming a Claude run. For the same task in Claude Code, Sonnet would be my choice: the change is small, but it touches two files and has several edge cases to review.

## Commits
The first commit contains the store and route together because neither delivers the endpoint on its own. The second contains these notes so review of the functional diff stays focused.

## Review
I checked missing and non-string fields, whitespace-only names, malformed email, and IDs that could otherwise be coerced unexpectedly. The endpoint does not apply any update until both fields pass validation; a failed update leaves the user unchanged. The existing tests were not modified.
