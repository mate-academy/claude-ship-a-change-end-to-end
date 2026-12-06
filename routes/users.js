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

// Basic sanity check: one "@", no whitespace, and a dot in the domain part.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Returns an error message for an invalid required string field, or null.
function validateRequiredString(value, field) {
  if (value === undefined || value === null) {
    return `${field} is required`;
  }
  if (typeof value !== "string") {
    return `${field} must be a string`;
  }
  if (value.trim() === "") {
    return `${field} must not be empty`;
  }
  return null;
}

// PUT /users/:id — update name and email; 400 on bad input, 404 if unknown
router.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  const body = req.body && typeof req.body === "object" ? req.body : {};
  const { name, email } = body;

  const error =
    validateRequiredString(name, "name") ||
    validateRequiredString(email, "email") ||
    (EMAIL_PATTERN.test(email.trim())
      ? null
      : "email must be a valid email address");

  if (error) {
    return res.status(400).json({ error });
  }

  const user = store.updateUser(id, {
    name: name.trim(),
    email: email.trim(),
  });

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  res.json(user);
});

module.exports = router;
