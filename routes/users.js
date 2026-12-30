const express = require("express");
const store = require("../db/store");

const router = express.Router();

// Basic shape check (something@domain.tld), not full RFC validation.
// The length cap runs first: the pattern is slow on very long malformed input.
const EMAIL_MAX_LENGTH = 254;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Returns the trimmed value, or "" for anything that isn't a string.
function trimString(value) {
  return typeof value === "string" ? value.trim() : "";
}

// GET /users — list every user
router.get("/", (req, res) => {
  res.json(store.getAllUsers());
});

// GET /users/:id — fetch a single user, or 404 if it doesn't exist
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = store.getUserById(id);

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  res.json(user);
});

// POST /users — create a user; name and email are required
router.post("/", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: "name and email are required" });
  }

  const user = store.createUser({ name, email });
  res.status(201).json(user);
});

// PUT /users/:id — replace a user's name and email; both are required
router.put("/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!store.getUserById(id)) {
    return res.status(404).json({ error: "User not found" });
  }

  const name = trimString(req.body.name);
  const email = trimString(req.body.email);

  if (!name || !email) {
    return res.status(400).json({ error: "name and email must be non-empty strings" });
  }

  if (email.length > EMAIL_MAX_LENGTH || !EMAIL_PATTERN.test(email)) {
    return res.status(400).json({ error: "email is not a valid address" });
  }

  res.json(store.updateUser(id, { name, email }));
});

module.exports = router;
