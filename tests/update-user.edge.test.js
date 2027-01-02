const test = require("node:test");
const assert = require("node:assert");
const request = require("supertest");

const app = require("../server");

const valid = { name: "Valid Name", email: "valid@example.com" };

test("PUT /users/:id rejects invalid names and leaves the user unchanged", async () => {
  const before = await request(app).get("/users/1");

  for (const name of [
    undefined,
    null,
    "",
    "   ",
    123,
    true,
    ["Ada"],
    {},
    "\u200B",
    "a\u0000b",
    "x".repeat(101),
  ]) {
    const res = await request(app).put("/users/1").send({ ...valid, name });
    assert.strictEqual(res.status, 400, `name: ${JSON.stringify(name)}`);
    assert.match(res.body.error, /^name /);
  }

  const after = await request(app).get("/users/1");
  assert.deepStrictEqual(after.body, before.body);
});

test("PUT /users/:id rejects invalid emails and leaves the user unchanged", async () => {
  const before = await request(app).get("/users/1");
  const invalid = [
    undefined,
    null,
    "",
    "   ",
    123,
    true,
    ["a@example.com"],
    {},
    "plainaddress",
    "a@localhost",
    "a b@example.com",
    "a@@example.com",
    "a@b..com",
    "a@.b.com",
    "a@b.com.",
    "<x>@y.z",
    "a\u0000@example.com",
    `${"a".repeat(250)}@example.com`,
  ];

  for (const email of invalid) {
    const res = await request(app).put("/users/1").send({ ...valid, email });
    assert.strictEqual(res.status, 400, `email: ${JSON.stringify(email)}`);
    assert.match(res.body.error, /^email /);
  }

  const after = await request(app).get("/users/1");
  assert.deepStrictEqual(after.body, before.body);
});

test("PUT /users/:id returns 400 for bodies that are not a JSON object", async () => {
  const bodies = [
    ["application/json", "[]"],
    ["application/json", "{bad json"],
    ["text/plain", "name=Ada"],
  ];

  for (const [type, body] of bodies) {
    const res = await request(app)
      .put("/users/1")
      .set("Content-Type", type)
      .send(body);
    assert.strictEqual(res.status, 400, `${type}: ${body}`);
  }

  const empty = await request(app).put("/users/1");
  assert.strictEqual(empty.status, 400);
});

test("PUT /users/:id returns 404 for ids that match no user", async () => {
  for (const id of ["abc", "-1", "0", "1.5", "1.0", "0x1", "1e0", "+1", "%201"]) {
    const res = await request(app).put(`/users/${id}`).send(valid);
    assert.strictEqual(res.status, 404, `id: ${id}`);
    assert.deepStrictEqual(res.body, { error: "User not found" });
  }
});

test("PUT /users/:id trims values, keeps the id, and persists", async () => {
  const body = {
    id: 999,
    name: "  Ada King  ",
    email: "  ada.king@example.com  ",
    role: "admin",
  };
  const expected = { id: 1, name: "Ada King", email: "ada.king@example.com" };

  const first = await request(app).put("/users/1").send(body);
  const second = await request(app).put("/users/1").send(body);
  const fetched = await request(app).get("/users/1");

  assert.strictEqual(first.status, 200);
  assert.deepStrictEqual(first.body, expected);
  assert.deepStrictEqual(second.body, expected);
  assert.deepStrictEqual(fetched.body, expected);
});

test("PUT /users/:id accepts values at the length limits", async () => {
  const name = "x".repeat(100);
  const email = `${"a".repeat(242)}@example.com`;
  assert.strictEqual(email.length, 254);

  const res = await request(app).put("/users/2").send({ name, email });

  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(res.body, { id: 2, name, email });
});

test("POST /users applies the same validation as PUT", async () => {
  for (const body of [{ ...valid, name: 123 }, { ...valid, email: "x" }]) {
    const res = await request(app).post("/users").send(body);
    assert.strictEqual(res.status, 400, JSON.stringify(body));
  }
});

test("PUT /users/:id answers malformed JSON with a JSON error", async () => {
  const res = await request(app)
    .put("/users/1")
    .set("Content-Type", "application/json")
    .send("{bad json");

  assert.strictEqual(res.status, 400);
  assert.deepStrictEqual(res.body, { error: "Request body must be valid JSON" });
});
