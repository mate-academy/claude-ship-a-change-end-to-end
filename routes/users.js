const express = require("express");
const store = require("../db/store");

const router = express.Router();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Parses a route id. Only positive integers are valid ("abc", "1.5", "0x1",
// " 1" and "-1" all return null).
function parseId(raw) {
  return /^[1-9]\d*$/.test(raw) ? Number(raw) : null;
}

// Validates a request body for create/update. Returns { error } or
// { value: { name, email } } with trimmed strings.
function validateUser(body) {
  const { name, email } = body ?? {};

  if (typeof name !== "string" || typeof email !== "string") {
    return { error: "name and email are required and must be strings" };
  }

  const trimmedName = name.trim();
  const trimmedEmail = email.trim();

  if (!trimmedName || !trimmedEmail) {
    return { error: "name and email must not be empty" };
  }
  if (!EMAIL_PATTERN.test(trimmedEmail)) {
    return { error: "email must be a valid email address" };
  }

  return { value: { name: trimmedName, email: trimmedEmail } };
}

// GET /users — list every user
router.get("/", (req, res) => {
  res.json(store.getAllUsers());
});

// GET /users/:id — fetch a single user, or 404 if it doesn't exist
router.get("/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: "id must be a positive integer" });
  }

  const user = store.getUserById(id);

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  res.json(user);
});

// POST /users — create a user; name and email are required, email is unique
router.post("/", (req, res) => {
  const { error, value } = validateUser(req.body);
  if (error) {
    return res.status(400).json({ error });
  }

  if (store.findUserByEmail(value.email)) {
    return res.status(409).json({ error: "email is already in use" });
  }

  const user = store.createUser(value);
  res.status(201).json(user);
});

// PUT /users/:id — replace name and email of an existing user
router.put("/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: "id must be a positive integer" });
  }

  const { error, value } = validateUser(req.body);
  if (error) {
    return res.status(400).json({ error });
  }

  if (!store.getUserById(id)) {
    return res.status(404).json({ error: "User not found" });
  }

  if (store.findUserByEmail(value.email, id)) {
    return res.status(409).json({ error: "email is already in use" });
  }

  const user = store.updateUser(id, value);
  res.json(user);
});

module.exports = router;
