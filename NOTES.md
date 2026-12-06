# Notes: update a user (`PUT /users/:id`)

## Plan

**First version (no plan mode).** I skipped the planning step for the original feature. I ran `npm test`, saw the failing update-user and `NOTES.md` tests, and asked Claude to fix them. It added `updateUser` to `db/store.js` and a `PUT /:id` route in `routes/users.js`. Without a plan to review, I missed a weak email check, and the PR review caught it.

**Review follow-up (plan mode).** After the PR review, I put the follow-up through plan mode. One part of it came first: the email-validation fix (commit `ab1ba4d`) was made and committed before I entered plan mode. The plan therefore covered the rest of the review response:

1. Add regression tests for the email check in a new file, `tests/update-user-email.test.js`, and leave the graded `tests/update-user.test.js` untouched.
2. Rewrite this file with the plan, the model rationale, and what the review found.
3. Run the tests, push to update the PR, and confirm CI passes.

It also stated what was out of scope: changing `POST /users` validation, and editing the graded test file. I read the plan and **approved it as written, without edits**.

## Model

I chose **Claude Opus 5.5** on purpose. This is a graded change, and the parts most likely to go wrong are edge cases: validation, the not-found path, and not breaking the existing routes. I wanted the most capable model for correctness. The trade-off is that the change is small, so a lighter model such as Sonnet would probably have been enough and quicker. For a larger or riskier change I'd make the same choice; for a change this size I'd consider the smaller model next time.

## Commits

One logical change per commit, so each one can be read and reverted on its own:

1. `Add updateUser helper to the in-memory store`: data access only.
2. `Add PUT /users/:id endpoint to update a user`: the route, built on the store helper.
3. `Add NOTES.md describing the update-user change`
4. `Reject malformed emails in PUT /users/:id`: review fix.
5. `Add regression tests for PUT /users/:id email validation`: locks the fix in.
6. `Update NOTES.md with plan, model rationale, and review findings`

## Review: what it found and confirmed

**Found and fixed.** The first email check only looked for an `@`, so `"@"` and `"person@"` were accepted. It now requires a non-empty local part and a domain with at least one dot, with no whitespace (`ab1ba4d`). I checked it by hand against `@`, `person@`, `@example.com`, `person@example`, `person@.com`, `person@example.`, `a b@example.com` and `a@@example.com`; all return 400, and real addresses still return 200. The new test file covers the main cases.

**Found and left for later.** `POST /users` still checks only `!name || !email`. It doesn't validate the email format or trim values, so creating a user is now looser than updating one. The assignment scopes this PR to the update endpoint, so I'm leaving it as a follow-up rather than widening the change.

**Confirmed fine:**
- An unknown id returns 404 `User not found`; a non-numeric id becomes `NaN`, so it returns 404 too rather than crashing.
- The body is validated before the user is looked up, so bad input always gets a 400, even for an id that doesn't exist.
- All data access goes through `store.updateUser` in `db/store.js`, following the existing pattern.
- `PUT` replaces both fields, and a body with only one field is rejected with 400 rather than merged.
- `npm test`: all 15 tests pass, and the provided `tests/update-user.test.js` is unchanged.
