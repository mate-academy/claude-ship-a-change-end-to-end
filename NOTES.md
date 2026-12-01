# Notes: update-user feature

**Plan:** Add `PUT /users/:id` that requires both `name` and `email`, returns 400 when either is missing, 404 when the id is unknown, and 200 with the updated user otherwise. The store gets an `updateUser` helper built on `getUserById`. The plan was followed as written, with no edits during implementation. I (as the human supervisor overseeing Claude’s work) did not make any corrections or additions of my own to the proposed plan.

**Model:** Implemented with the Claude coding assistant in Claude Code. The model used in this session was Haiku 5.5. This language model was chosen for the task because the required change was quite simple. Using a more capable language model for this purpose would have been an unnecessary waste of resources/money.

**Commit split:** One logical change per commit: the store helper, the route, the notes, then the 404-first ordering fix, then the stricter validation and its notes. Unrelated working-tree changes (package-lock.json) were left out.

**Review:** The first version validated the body before the lookup, so an unknown id with an empty body returned 400 instead of 404. Review caught this, and the order was changed so 404 wins, with the body checked only for existing users. A test (`tests/update-user-order.test.js`) covers that order and checks that a rejected update leaves the user unchanged.

PR review then found that the truthy-only check let wrong types and whitespace-only strings through. Validation now requires both fields to be strings, rejects blank names, and checks that the email has a basic `local@domain.tld` shape. Valid values are stored trimmed. Tests are in `tests/update-user-validation.test.js`.

A later review noted that destructuring `req.body` throws when no body is parsed. In this app `express.json()` always sets `req.body` to an object, so the crash cannot happen here. The handler now defaults to `{}` anyway, and a test mounts the router without the JSON parser to prove a missing body returns 400. POST still uses the old truthy check and is left for a follow-up.
