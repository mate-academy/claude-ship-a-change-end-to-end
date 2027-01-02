const express = require("express");
const store = require("../db/store");

const router = express.Router();

const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
// A deliberately simple shape check: something@label.label, no empty labels
const EMAIL_PATTERN = /^[^\s@<>\p{Cc}]+@[^\s@<>.\p{Cc}]+(\.[^\s@<>.\p{Cc}]+)+$/u;

// Returns the trimmed fields, or an error message for the first invalid one
function validateUser({ name, email }) {
  const trimmedName = typeof name === "string" ? name.trim() : "";

  // Needs a visible character, so zero-width input doesn't count as a name
  if (
    !/[\p{L}\p{N}\p{P}\p{S}]/u.test(trimmedName) ||
    /\p{Cc}/u.test(trimmedName) ||
    trimmedName.length > MAX_NAME_LENGTH
  ) {
    return {
      error: `name is required and must be a non-empty string of at most ${MAX_NAME_LENGTH} characters`,
    };
  }

  const trimmedEmail = typeof email === "string" ? email.trim() : "";

  if (
    trimmedEmail.length > MAX_EMAIL_LENGTH ||
    !EMAIL_PATTERN.test(trimmedEmail)
  ) {
    return { error: "email is required and must be a valid email address" };
  }

  return { name: trimmedName, email: trimmedEmail };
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

// PUT /users/:id — replace a user's name and email, or 404 if it doesn't exist
router.put("/:id", (req, res) => {
  const { error, name, email } = validateUser(req.body);

  if (error) {
    return res.status(400).json({ error });
  }

  // Only plain positive integers: Number() alone would accept "1.0" or "0x1"
  const id = /^[1-9]\d*$/.test(req.params.id) ? Number(req.params.id) : NaN;
  const user = store.updateUser(id, { name, email });

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  res.json(user);
});

module.exports = router;
