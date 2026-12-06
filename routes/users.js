const express = require("express");
const store = require("../db/store");

const router = express.Router();

// One "@" with a non-empty local part, and a domain that has at least one
// dot with text on both sides. No whitespace anywhere. Rejects values such as
// "@", "person@", "@example.com" and "person@example".
const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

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
  const { name, email } = req.body || {};

  const isNonEmptyString = (value) =>
    typeof value === "string" && value.trim() !== "";

  if (!isNonEmptyString(name) || !isNonEmptyString(email)) {
    return res.status(400).json({ error: "name and email are required" });
  }

  if (!EMAIL_PATTERN.test(email.trim())) {
    return res.status(400).json({ error: "email must be a valid email address" });
  }

  const user = store.updateUser(id, { name: name.trim(), email: email.trim() });

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  res.json(user);
});

module.exports = router;
