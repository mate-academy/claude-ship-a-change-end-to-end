// Edge cases for PUT /users/:id, beyond the grading tests in
// update-user.test.js.

const test = require("node:test");
const assert = require("node:assert");
const express = require("express");
const request = require("supertest");

const app = require("../server");
const usersRoutes = require("../routes/users");

async function createUser() {
  const res = await request(app)
    .post("/users")
    .send({ name: "Grace Hopper", email: "grace@example.com" });
  return res.body;
}

test("PUT /users/:id saves the change, so a later GET returns it", async () => {
  const { id } = await createUser();

  await request(app)
    .put(`/users/${id}`)
    .send({ name: "  Grace M. Hopper ", email: " gmh@example.com " });

  const res = await request(app).get(`/users/${id}`);
  assert.deepStrictEqual(res.body, {
    id,
    name: "Grace M. Hopper",
    email: "gmh@example.com",
  });
});

test("PUT /users/:id rejects invalid fields and leaves the user unchanged", async () => {
  const user = await createUser();
  const name = "New Name";
  const email = "new@example.com";
  const invalid = [
    { body: {}, field: /^name/ },
    { body: { email }, field: /^name/ },
    { body: { name: "   ", email }, field: /^name/ },
    { body: { name: 123, email }, field: /^name/ },
    { body: { name: null, email }, field: /^name/ },
    { body: { name }, field: /^email/ },
    { body: { name, email: "" }, field: /^email/ },
    { body: { name, email: ["new@example.com"] }, field: /^email/ },
    { body: { name, email: "not-an-email" }, field: /^email/ },
    { body: { name, email: "a@b" }, field: /^email/ },
    { body: { name, email: "a b@example.com" }, field: /^email/ },
  ];

  for (const { body, field } of invalid) {
    const res = await request(app).put(`/users/${user.id}`).send(body);
    const label = JSON.stringify(body);
    assert.strictEqual(res.status, 400, `expected 400 for ${label}`);
    assert.match(res.body.error, field, `wrong field blamed for ${label}`);
  }

  const res = await request(app).get(`/users/${user.id}`);
  assert.deepStrictEqual(res.body, user);
});

test("PUT /users/:id with no body at all returns 400", async () => {
  const res = await request(app).put("/users/1");
  assert.strictEqual(res.status, 400);
});

test("PUT /users/:id returns 400 when req.body is undefined", async () => {
  // Express 4's JSON parser turns a missing body into {}, so mount the router
  // without a parser to leave req.body undefined.
  const bareApp = express();
  bareApp.use("/users", usersRoutes);

  const res = await request(bareApp).put("/users/1");

  assert.strictEqual(res.status, 400);
  assert.match(res.body.error, /^name/);
});

test("PUT /users/:id ignores an id in the body", async () => {
  const { id } = await createUser();

  const res = await request(app)
    .put(`/users/${id}`)
    .send({ id: 1, name: "Grace", email: "grace@example.com", admin: true });

  assert.deepStrictEqual(res.body, {
    id,
    name: "Grace",
    email: "grace@example.com",
  });
});

test("PUT /users/:id returns a JSON 404 for an unknown or non-numeric id", async () => {
  for (const id of ["9999", "abc"]) {
    const res = await request(app)
      .put(`/users/${id}`)
      .send({ name: "Nobody", email: "nobody@example.com" });

    assert.strictEqual(res.status, 404);
    assert.deepStrictEqual(res.body, { error: "User not found" });
  }
});

test("PUT /users/:id rejects an email that is too long", async () => {
  // Well-formed apart from its length, so only the length check can reject it.
  const email = `${"a".repeat(250)}@example.com`;

  const res = await request(app).put("/users/1").send({ name: "Ada", email });

  assert.strictEqual(res.status, 400);
  assert.match(res.body.error, /^email/);
});
