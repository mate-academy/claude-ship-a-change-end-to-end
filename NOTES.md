# Notes: update a user (PUT /users/:id)

## Plan
The plan added the update endpoint through `db/store.js`. It returns 400 for missing or bad input and 404 for an unknown user. I changed one thing before approving: Claude should ask me for these notes instead of writing them alone.

## Model
I used Claude Opus 5.5 (model ID `claude-opus-5-5`, as shown by `/model` in my Claude Code session). A strong model made sense because I can't check the code myself, so I needed it to get the edge cases right.

## Commits
There are three commits: the store helper, then the route, then this NOTES.md. Each one is a single step, so each commit message makes sense on its own.

## Review
The review found no problems in the endpoint code. It confirmed that the 404 and 400 cases work. It noted two things:
- Duplicate emails are allowed, the same as when creating a user.
- Bad input gets a 400 before the 404 check.

The review also caught a stray change that switched `db/store.js` to CRLF line endings, and it was fixed by putting back LF in the first commit.
