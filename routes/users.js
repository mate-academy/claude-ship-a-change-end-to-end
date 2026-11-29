const express = require("express");
const store = require("../db/store");

const router = express.Router();

// Local part: letters, digits and _%+- with single dots between groups.
// Domain: dot-separated labels (no leading/trailing hyphen), TLD of 2+ letters.
const EMAIL_PATTERN =
  /^[a-z0-9_%+-]+(?:\.[a-z0-9_%+-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/;

const NAME_MAX_LENGTH = 100;
const EMAIL_MAX_LENGTH = 254; // RFC 5321 limit for an address

// Parses a route id. Only positive integers are valid ("abc", "1.5", "0x1",
// " 1" and "-1" all return null).
function parseId(raw) {
  return /^[1-9]\d*$/.test(raw) ? Number(raw) : null;
}

// Validates a request body for create/update. Returns { error } or
// { value: { name, email } }. Strings are trimmed and the email is lowercased
// so that the same address is always stored the same way.
function validateUser(body) {
  const { name, email } = body ?? {};

  if (typeof name !== "string" || typeof email !== "string") {
    return { error: "name and email are required and must be strings" };
  }

  const trimmedName = name.trim();
  const normalizedEmail = email.trim().toLowerCase();

  if (!trimmedName || !normalizedEmail) {
    return { error: "name and email must not be empty" };
  }
  if (trimmedName.length > NAME_MAX_LENGTH) {
    return { error: `name must be at most ${NAME_MAX_LENGTH} characters` };
  }
  if (normalizedEmail.length > EMAIL_MAX_LENGTH) {
    return { error: `email must be at most ${EMAIL_MAX_LENGTH} characters` };
  }
  if (!EMAIL_PATTERN.test(normalizedEmail)) {
    return { error: "email must be a valid email address" };
  }

  return { value: { name: trimmedName, email: normalizedEmail } };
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
