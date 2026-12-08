
# Development Notes

## Plan
- Implement the PUT /users/:id endpoint.
- Add an updateUser function to the data store.
- Validate the request body.
- Handle users that do not exist.
- Add tests for successful updates and error cases.

## Model Choice
Used ChatGPT (GPT-6) for implementation guidance, debugging, and code review.

## Commit Split
1. Add updateUser functionality to db/store.js.
2. Add PUT /users/:id endpoint to routes/users.js.
3. Add tests for the update endpoint.

## Review Findings
- The update endpoint must return 400 when name or email is missing.
- It must return 404 when the requested user does not exist.
- Successful updates should return the updated user.
- The existing GET and POST endpoints should continue working.
