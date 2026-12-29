const test = require("node:test");
const assert = require("node:assert");
const request = require("supertest");

const app = require("../server");

test("GET /health returns ok", async () => {
  const res = await request(app).get("/health");
  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.body.status, "ok");
});

test("GET /users returns a list of users", async () => {
  const res = await request(app).get("/users");
  assert.strictEqual(res.status, 200);
  assert.ok(Array.isArray(res.body));
  assert.ok(res.body.length >= 1);
});

test("GET /users/:id returns 404 for a user that does not exist", async () => {
  const res = await request(app).get("/users/9999");
  assert.strictEqual(res.status, 404);
});

test("POST /users with no body returns 400", async () => {
  const res = await request(app).post("/users").send({});
  assert.strictEqual(res.status, 400);
});

const invalidUpdates = [
  ["a non-string name", { name: 42, email: "ada@example.com" }],
  ["a blank name", { name: "   ", email: "ada@example.com" }],
  ["a malformed email", { name: "Ada", email: "not-an-email" }],
];

for (const [label, body] of invalidUpdates) {
  test(`PUT /users/:id with ${label} returns 400 and changes nothing`, async () => {
    const before = (await request(app).get("/users/1")).body;

    const res = await request(app).put("/users/1").send(body);

    assert.strictEqual(res.status, 400);
    assert.ok(res.body.error);
    const after = (await request(app).get("/users/1")).body;
    assert.deepStrictEqual(after, before);
  });
}

test("PUT /users/:id trims values and ignores an id in the body", async () => {
  const res = await request(app)
    .put("/users/2")
    .send({ id: 99, name: "  Alan M. Turing ", email: " alan@example.org " });

  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(res.body, {
    id: 2,
    name: "Alan M. Turing",
    email: "alan@example.org",
  });
});

test("PUT /users/:id with malformed JSON returns a JSON 400", async () => {
  const res = await request(app)
    .put("/users/1")
    .type("json")
    .send('{"name":');

  assert.strictEqual(res.status, 400);
  assert.deepStrictEqual(res.body, { error: "Request body is not valid JSON" });
});
