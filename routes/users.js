const express = require("express");
const store = require("../db/store");

const router = express.Router();

// The rules for a valid user, shared by create and update.
// Returns { error } for invalid input, otherwise the trimmed { name, email }.
function validateUserInput({ name, email }) {
  if (!name || !email) {
    return { error: "name and email are required" };
  }

  if (typeof name !== "string" || typeof email !== "string") {
    return { error: "name and email must be non-empty strings" };
  }

  const trimmedName = name.trim();
  const trimmedEmail = email.trim();

  if (!trimmedName || !trimmedEmail) {
    return { error: "name and email must be non-empty strings" };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    return { error: "email must be a valid email address" };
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
  const { error, name, email } = validateUserInput(req.body);

  if (error) {
    return res.status(400).json({ error });
  }

  const user = store.createUser({ name, email });
  res.status(201).json(user);
});

// PUT /users/:id — replace a user's name and email
// Returns 400 for missing or invalid fields, 404 if the user doesn't exist.
router.put("/:id", (req, res) => {
  const { error, name, email } = validateUserInput(req.body);

  if (error) {
    return res.status(400).json({ error });
  }

  const id = Number(req.params.id);
  const user = store.updateUser(id, { name, email });

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  res.json(user);
});

module.exports = router;
