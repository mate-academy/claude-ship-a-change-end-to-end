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

test("GET /users/:id with a non-numeric id returns 400", async () => {
  for (const id of ["abc", "1.5", "0x1", "-1", "0"]) {
    const res = await request(app).get(`/users/${id}`);
    assert.strictEqual(res.status, 400, `id ${id}`);
  }
});

test("POST /users rejects non-string name", async () => {
  const res = await request(app)
    .post("/users")
    .send({ name: 123, email: "a@example.com" });
  assert.strictEqual(res.status, 400);
});

test("POST /users rejects a whitespace-only name", async () => {
  const res = await request(app)
    .post("/users")
    .send({ name: "   ", email: "a@example.com" });
  assert.strictEqual(res.status, 400);
});

test("POST /users rejects an invalid email", async () => {
  const res = await request(app)
    .post("/users")
    .send({ name: "Bad Email", email: "not-an-email" });
  assert.strictEqual(res.status, 400);
});

test("POST /users with malformed JSON returns a JSON 400", async () => {
  const res = await request(app)
    .post("/users")
    .set("Content-Type", "application/json")
    .send("{ bad json");
  assert.strictEqual(res.status, 400);
  assert.strictEqual(res.body.error, "Invalid JSON body");
});

test("PUT /users/:id with a non-numeric id returns 400", async () => {
  const res = await request(app)
    .put("/users/abc")
    .send({ name: "X", email: "x@example.com" });
  assert.strictEqual(res.status, 400);
});

test("PUT /users/:id rejects an invalid email and leaves the user unchanged", async () => {
  const before = await request(app).get("/users/2");
  const res = await request(app)
    .put("/users/2")
    .send({ name: "Changed", email: "nope" });
  assert.strictEqual(res.status, 400);
  const after = await request(app).get("/users/2");
  assert.deepStrictEqual(after.body, before.body);
});

test("unknown routes return a JSON 404", async () => {
  const res = await request(app).get("/nope");
  assert.strictEqual(res.status, 404);
  assert.strictEqual(res.body.error, "Not found");
});

test("POST /users rejects an email already in use, ignoring case", async () => {
  const res = await request(app)
    .post("/users")
    .send({ name: "Dup", email: "ALAN@example.com" });
  assert.strictEqual(res.status, 409);
});

test("PUT /users/:id rejects an email owned by another user", async () => {
  const created = await request(app)
    .post("/users")
    .send({ name: "Owner", email: "owner-one@example.com" });
  const res = await request(app)
    .put(`/users/${created.body.id}`)
    .send({ name: "Owner", email: "ada@example.com" });
  assert.strictEqual(res.status, 409);
});

test("PUT /users/:id allows a user to keep their own email", async () => {
  const created = await request(app)
    .post("/users")
    .send({ name: "Keeper", email: "keeper@example.com" });
  const res = await request(app)
    .put(`/users/${created.body.id}`)
    .send({ name: "Keeper Renamed", email: "KEEPER@example.com" });
  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.body.name, "Keeper Renamed");
});

test("PUT /users/:id for a missing user returns 404 even if the email is taken", async () => {
  const res = await request(app)
    .put("/users/9999")
    .send({ name: "Ghost", email: "ada@example.com" });
  assert.strictEqual(res.status, 404);
});

test("POST /users rejects malformed emails", async () => {
  const bad = [
    "a@b..c",
    "a@b.c",
    "a..b@x.co",
    ".a@x.co",
    "a.@x.co",
    "a@-x.co",
    "a@x-.co",
    "a b@x.co",
  ];
  for (const email of bad) {
    const res = await request(app)
      .post("/users")
      .send({ name: "Bad", email });
    assert.strictEqual(res.status, 400, `email ${email}`);
  }
});

test("POST /users stores the email lowercased", async () => {
  const res = await request(app)
    .post("/users")
    .send({ name: "Case", email: "  Mixed.Case@Example.COM " });
  assert.strictEqual(res.status, 201);
  assert.strictEqual(res.body.email, "mixed.case@example.com");
});

test("POST /users accepts a name of exactly 100 characters", async () => {
  const res = await request(app)
    .post("/users")
    .send({ name: "n".repeat(100), email: "long-name@example.com" });
  assert.strictEqual(res.status, 201);
});

test("POST /users rejects a name over 100 characters", async () => {
  const res = await request(app)
    .post("/users")
    .send({ name: "n".repeat(101), email: "too-long-name@example.com" });
  assert.strictEqual(res.status, 400);
});

test("POST /users rejects an email over 254 characters", async () => {
  const email = `${"a".repeat(250)}@b.co`; // 255 characters
  const res = await request(app).post("/users").send({ name: "Long", email });
  assert.strictEqual(res.status, 400);
});

test("PUT /users/:id rejects a name over 100 characters", async () => {
  const created = await request(app)
    .post("/users")
    .send({ name: "Short", email: "short-put@example.com" });
  const res = await request(app)
    .put(`/users/${created.body.id}`)
    .send({ name: "n".repeat(101), email: "short-put@example.com" });
  assert.strictEqual(res.status, 400);
});
