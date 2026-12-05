# Notes

## Plan
I planned the change in plan mode first. The plan touched db/store.js (an updateUser helper that returns null when the user is missing) and routes/users.js (a PUT /:id route following the existing GET and POST pattern). It covered 400 for missing or invalid fields and 404 for an unknown id. I did not need to edit the plan before approving it.

## Model
I chose Sonnet. The feature is small and well specified by the tests, so a faster, cheaper model was enough and a larger one would not add value.

## Commits
I split the work into three commits: the store helper, the route with validation, and NOTES.md. Each commit is one logical change that can be understood and reverted on its own.

## Review
The review confirmed that the route goes through the store, and that validation runs before the lookup, so invalid input always returns 400. It also checked that a missing body does not crash the route and that an unknown id returns 404.
