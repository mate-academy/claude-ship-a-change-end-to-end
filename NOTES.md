# Notes: update-user feature

**Plan:** Add `PUT /users/:id` that requires both `name` and `email`, returns 400 when either is missing, 404 when the id is unknown, and 200 with the updated user otherwise. The store gets an `updateUser` helper built on `getUserById`. The plan was followed as written, with no edits during implementation.

**Model:** Implemented with the Claude coding assistant in Claude Code. The model used in this session was Haiku 5.5. This language model was chosen for the task because the required change was quite simple. Using a more capable language model for this purpose would have been an unnecessary waste of resources/money.

**Commit split:** One logical change per commit: the store helper, then the route, then these notes. Unrelated working-tree changes (package-lock.json) were left out.

**Review:** The first version validated the body before the lookup, so an unknown id with an empty body returned 400 instead of 404. Review caught this, and the order was changed so 404 wins, with the body checked only for existing users. A test (`tests/update-user-order.test.js`) covers that order and checks that a rejected update leaves the user unchanged. Left out extra type and email-format checks to stay consistent with the existing code.
