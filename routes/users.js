const express = require("express");
const store = require("../db/store");

const router = express.Router();

// Deliberately loose: something@domain.tld with no spaces. Domain labels
// exclude dots so that a long hostile input cannot cause heavy backtracking.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

function isNonBlankString(value) {
  return typeof value === "string" && value.trim() !== "";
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

// PUT /users/:id — replace a user's name and email, or 404 if it doesn't exist
router.put("/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!store.getUserById(id)) {
    return res.status(404).json({ error: "User not found" });
  }

  const { name, email } = req.body || {};

  if (!isNonBlankString(name) || !isNonBlankString(email)) {
    return res.status(400).json({ error: "name and email are required" });
  }

  const trimmedEmail = email.trim();

  if (!EMAIL_PATTERN.test(trimmedEmail)) {
    return res.status(400).json({ error: "email must be a valid email address" });
  }

  res.json(store.updateUser(id, { name: name.trim(), email: trimmedEmail }));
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

module.exports = router;
