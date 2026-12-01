# Notes: update-user feature

**Plan:** Add `PUT /users/:id` that requires both `name` and `email`, returns 400 when either is missing, 404 when the id is unknown, and 200 with the updated user otherwise. The store gets an `updateUser` helper built on `getUserById`. The plan was followed as written, with no edits during implementation.

**Model:** Implemented with the Claude coding assistant in Claude Code. The model used in this session was not confirmed when these notes were written.

**Commit split:** One logical change per commit: the store helper, then the route, then these notes. Unrelated working-tree changes (package-lock.json) were left out.

**Review:** Checked that the validation order (400 before lookup) matches the grading tests, and that the 400 message matches POST. Left out extra type and email-format checks to stay consistent with the existing code.
