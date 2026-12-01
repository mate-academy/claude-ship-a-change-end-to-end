// Field validation for PUT /users/:id. Missing or wrong-typed fields, and
// blank or malformed values, are rejected with 400 before the store is
// touched. Valid values are stored trimmed.

const test = require("node:test");
const assert = require("node:assert");
const express = require("express");
const request = require("supertest");

const app = require("../server");
const usersRoutes = require("../routes/users");

const validEmail = "valid@example.com";

test("PUT /users/:id returns 400 when name is a non-string", async () => {
  for (const name of [123, true, {}, ["Ada"], null]) {
    const res = await request(app)
      .put("/users/1")
      .send({ name, email: validEmail });

    assert.strictEqual(res.status, 400, `name=${JSON.stringify(name)}`);
  }
});

test("PUT /users/:id returns 400 when email is a non-string", async () => {
  for (const email of [123, true, {}, ["a@b.io"], null]) {
    const res = await request(app)
      .put("/users/1")
      .send({ name: "Ada", email });

    assert.strictEqual(res.status, 400, `email=${JSON.stringify(email)}`);
  }
});

test("PUT /users/:id returns 400 for whitespace-only fields", async () => {
  const blankName = await request(app)
    .put("/users/1")
    .send({ name: "   ", email: validEmail });
  assert.strictEqual(blankName.status, 400);

  const blankEmail = await request(app)
    .put("/users/1")
    .send({ name: "Ada", email: "   " });
  assert.strictEqual(blankEmail.status, 400);
});

test("PUT /users/:id returns 400 for a malformed email", async () => {
  for (const email of ["not-an-email", "a@b", "a b@c.io"]) {
    const res = await request(app)
      .put("/users/1")
      .send({ name: "Ada", email });

    assert.strictEqual(res.status, 400, `email=${email}`);
  }
});

test("PUT /users/:id returns 404 for an unknown id even with invalid types", async () => {
  const res = await request(app)
    .put("/users/9999")
    .send({ name: 123, email: "not-an-email" });

  assert.strictEqual(res.status, 404);
});

test("PUT /users/:id stores trimmed values", async () => {
  const res = await request(app)
    .put("/users/2")
    .send({ name: "  Alan M. Turing  ", email: "  alan.turing@example.com " });

  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.body.name, "Alan M. Turing");
  assert.strictEqual(res.body.email, "alan.turing@example.com");

  const stored = await request(app).get("/users/2");
  assert.strictEqual(stored.body.name, "Alan M. Turing");
  assert.strictEqual(stored.body.email, "alan.turing@example.com");
});

test("PUT /users/:id leaves the user unchanged after a rejected update", async () => {
  const before = await request(app).get("/users/1");

  const res = await request(app)
    .put("/users/1")
    .send({ name: 42, email: validEmail });
  assert.strictEqual(res.status, 400);

  const after = await request(app).get("/users/1");
  assert.deepStrictEqual(after.body, before.body);
});

test("PUT /users/:id returns 400 when the router gets no parsed body", async () => {
  // Mount the router without express.json() so req.body is never set
  const bare = express();
  bare.use("/users", usersRoutes);

  const withBody = await request(bare).put("/users/1").send({ name: "A" });
  assert.strictEqual(withBody.status, 400);

  const noBody = await request(bare).put("/users/1");
  assert.strictEqual(noBody.status, 400);
});
