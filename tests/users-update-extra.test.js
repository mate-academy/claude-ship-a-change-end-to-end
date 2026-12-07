// Extra edge-case tests for PUT /users/:id (the provided update-user tests stay untouched).

const test = require("node:test");
const assert = require("node:assert");
const request = require("supertest");

const app = require("../server");

async function createUser() {
  const res = await request(app)
    .post("/users")
    .send({ name: "Edge Case", email: "edge@example.com" });
  return res.body;
}

test("PUT with no body at all returns 400 instead of crashing", async () => {
  const res = await request(app).put("/users/1");
  assert.strictEqual(res.status, 400);
  assert.ok(res.body.error);
});

test("PUT rejects non-string and blank values with 400", async () => {
  for (const body of [
    { name: 5, email: "a@example.com" },
    { name: "A", email: null },
    { name: "   ", email: "a@example.com" },
    { name: "A", email: "" },
  ]) {
    const res = await request(app).put("/users/1").send(body);
    assert.strictEqual(res.status, 400, JSON.stringify(body));
  }
});

test("PUT with a non-numeric id returns 404", async () => {
  const res = await request(app)
    .put("/users/abc")
    .send({ name: "A", email: "a@example.com" });
  assert.strictEqual(res.status, 404);
  assert.deepStrictEqual(res.body, { error: "User not found" });
});

test("PUT trims whitespace and persists the change", async () => {
  const user = await createUser();
  const res = await request(app)
    .put(`/users/${user.id}`)
    .send({ name: "  New Name ", email: " new@example.com " });
  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.body.id, user.id);
  assert.strictEqual(res.body.name, "New Name");

  const fetched = await request(app).get(`/users/${user.id}`);
  assert.strictEqual(fetched.body.email, "new@example.com");
});

test("a rejected PUT leaves the user unchanged", async () => {
  const user = await createUser();
  await request(app).put(`/users/${user.id}`).send({ name: "Only name" });
  const fetched = await request(app).get(`/users/${user.id}`);
  assert.strictEqual(fetched.body.name, "Edge Case");
});
