const express = require("express");
const store = require("../db/store");

const router = express.Router();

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

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim() !== "";
}

// PUT /users/:id — replace a user's name and email; 400 on bad input,
// 404 if the user doesn't exist
router.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  // req.body is undefined when no parser ran; treat that as missing fields.
  const { name, email } = req.body || {};

  if (!isNonEmptyString(name) || !isNonEmptyString(email)) {
    return res.status(400).json({ error: "name and email are required" });
  }

  if (!EMAIL_PATTERN.test(email)) {
    return res.status(400).json({ error: "email must be a valid email address" });
  }

  // Only plain digits identify a user; Number() alone would also accept
  // forms like "0x1" or "1e0" and overwrite user 1.
  const user = /^\d+$/.test(req.params.id)
    ? store.updateUser(id, { name: name.trim(), email })
    : undefined;

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  res.json(user);
});

module.exports = router;
