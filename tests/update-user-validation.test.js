const test = require("node:test");
const assert = require("node:assert");
const request = require("supertest");

const app = require("../server");

const valid = { name: "Ada King", email: "ada.king@example.com" };

const invalidBodies = [
  ["a blank name", { ...valid, name: "   " }],
  ["a non-string name", { ...valid, name: 42 }],
  ["a badly formed email", { ...valid, email: "not-an-email" }],
  ["an email with an empty domain label", { ...valid, email: "a@b..co" }],
  ["an array instead of an object", []],
];

for (const [label, body] of invalidBodies) {
  test(`PUT /users/:id with ${label} returns 400 and changes nothing`, async () => {
    const before = await request(app).get("/users/1");
    const snapshot = { ...before.body };

    const res = await request(app).put("/users/1").send(body);
    const after = await request(app).get("/users/1");

    assert.strictEqual(res.status, 400);
    assert.ok(res.body.error);
    assert.deepStrictEqual(after.body, snapshot);
  });
}

test("PUT /users/:id trims values and ignores an id in the body", async () => {
  const res = await request(app)
    .put("/users/2")
    .send({ id: 99, name: "  Alan M. Turing ", email: " amt@example.com " });
  const stored = await request(app).get("/users/2");

  const expected = { id: 2, name: "Alan M. Turing", email: "amt@example.com" };
  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(res.body, expected);
  assert.deepStrictEqual(stored.body, expected);
});

test("PUT /users/:id rejects a hostile email quickly", async () => {
  const email = "a@" + ".".repeat(90000) + "@";
  const started = Date.now();

  const res = await request(app).put("/users/1").send({ ...valid, email });

  assert.strictEqual(res.status, 400);
  assert.ok(Date.now() - started < 2000, "email check took too long");
});

test("PUT /users/:id with no body returns 400 and changes nothing", async () => {
  const before = await request(app).get("/users/1");
  const snapshot = { ...before.body };

  const res = await request(app).put("/users/1");
  const after = await request(app).get("/users/1");

  assert.strictEqual(res.status, 400);
  assert.strictEqual(res.body.error, "name and email are required");
  assert.deepStrictEqual(after.body, snapshot);
});
