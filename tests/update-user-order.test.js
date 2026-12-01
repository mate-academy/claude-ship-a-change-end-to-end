// Precedence for PUT /users/:id: unknown id -> 404 first, then missing
// field -> 400. A rejected update must not change the stored user.

const test = require("node:test");
const assert = require("node:assert");
const request = require("supertest");

const app = require("../server");

test("PUT /users/:id returns 404 for an unknown id even with an empty body", async () => {
  const res = await request(app).put("/users/9999").send({});

  assert.strictEqual(res.status, 404);
});

test("PUT /users/:id returns 404 for an unknown id even with a partial body", async () => {
  const res = await request(app).put("/users/9999").send({ name: "Nobody" });

  assert.strictEqual(res.status, 404);
});

test("PUT /users/:id returns 400 for an existing id with an empty body", async () => {
  const res = await request(app).put("/users/1").send({});

  assert.strictEqual(res.status, 400);
});

test("PUT /users/:id with an invalid body leaves the user unchanged", async () => {
  const before = await request(app).get("/users/1");

  const res = await request(app).put("/users/1").send({ name: "Changed" });
  assert.strictEqual(res.status, 400);

  const after = await request(app).get("/users/1");
  assert.deepStrictEqual(after.body, before.body);
});
