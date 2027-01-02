const test = require("node:test");
const assert = require("node:assert");
const request = require("supertest");

const app = require("../server");

const valid = { name: "Valid Name", email: "valid@example.com" };

test("PUT /users/:id rejects invalid names and leaves the user unchanged", async () => {
  const before = await request(app).get("/users/1");

  for (const name of [undefined, null, "", "   ", 123, true, ["Ada"], {}]) {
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
  for (const id of ["abc", "-1", "1.5"]) {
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
