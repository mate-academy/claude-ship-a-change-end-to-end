// Regression tests for email validation on PUT /users/:id.
// The first version only checked for an "@", so values like "@" and
// "person@" were accepted. These lock in the stricter check.

const test = require("node:test");
const assert = require("node:assert");
const request = require("supertest");

const app = require("../server");

const malformedEmails = [
  "@",
  "person@",
  "@example.com",
  "person@example",
  "a b@example.com",
];

for (const email of malformedEmails) {
  test(`PUT /users/:id rejects malformed email ${JSON.stringify(email)} with 400`, async () => {
    const res = await request(app).put("/users/1").send({ name: "Ada", email });

    assert.strictEqual(res.status, 400);
    assert.strictEqual(res.body.error, "email must be a valid email address");
  });
}

test("PUT /users/:id accepts a valid email and trims surrounding spaces", async () => {
  const res = await request(app)
    .put("/users/1")
    .send({ name: "Ada Lovelace", email: "  ada.lovelace@example.com  " });

  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.body.email, "ada.lovelace@example.com");
});
