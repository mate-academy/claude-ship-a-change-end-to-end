// Extra coverage for PUT /users/:id email validation.

const test = require("node:test");
const assert = require("node:assert");
const request = require("supertest");

const app = require("../server");

const invalid = ["user@", "@example.com", "@", "a@b", "no-at-sign", "a b@example.com", "a@@example.com", "a@example..com"];

for (const email of invalid) {
  test(`PUT /users/:id rejects malformed email "${email}"`, async () => {
    const res = await request(app).put("/users/1").send({ name: "Ada", email });
    assert.strictEqual(res.status, 400);
  });
}

test("PUT /users/:id accepts a well-formed email", async () => {
  const res = await request(app)
    .put("/users/1")
    .send({ name: "Ada Lovelace", email: "ada.l+tag@mail.example.com" });
  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.body.email, "ada.l+tag@mail.example.com");
});
