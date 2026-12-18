# NOTES

**Plan.** Approved plan: add `updateUser(id, {name, email})` to `db/store.js`, then `PUT /users/:id` in `routes/users.js` following the existing pattern (parse id with `Number`, validate inline, respond `{ error }` with 400/404). I did not edit the plan before approving; I only chose the order validation (400) first, then lookup (404), like POST.

**Model.** I used Sonnet: a strong all-rounder that handles most tasks well, and this change is small and well specified by the tests, so a heavier model wasn't needed.

**Commits.** Three logical commits: (1) the store helper, (2) the route, (3) this NOTES.md. Data access and HTTP handling are separate concerns, so each commit is understandable and revertable on its own.

**Review.** Self-review checked: unknown id and non-numeric id (`/users/abc` -> NaN -> 404, no crash), missing/empty/non-string fields (400, and the store is not touched so nothing is half-updated), and extra body fields (ignored). `npm test` is green (9 pass) and lint is clean. No bugs found; the main design choice confirmed was that 400 is checked before 404.
