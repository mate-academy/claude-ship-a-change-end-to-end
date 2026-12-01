const express = require("express");
const store = require("../db/store");

const router = express.Router();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Returns an error message for the first invalid field, or null if both are valid.
function validateUserFields({ name, email }) {
  const isMissing = (value) => value === undefined || value === null;

  if (isMissing(name) || isMissing(email)) {
    return "name and email are required";
  }
  if (typeof name !== "string" || name.trim() === "") {
    return "name must be a non-empty string";
  }
  if (typeof email !== "string" || !EMAIL_PATTERN.test(email.trim())) {
    return "email must be a valid email address";
  }
  return null;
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

// PUT /users/:id — update a user's name and email; both are required
router.put("/:id", (req, res) => {
  const id = Number(req.params.id);

  // Unknown id is 404 regardless of what the body contains
  if (!store.getUserById(id)) {
    return res.status(404).json({ error: "User not found" });
  }

  // Default to an empty object so a request with no parsed body gets a 400, not a crash
  const { name, email } = req.body || {};
  const error = validateUserFields({ name, email });

  if (error) {
    return res.status(400).json({ error });
  }

  const user = store.updateUser(id, { name: name.trim(), email: email.trim() });
  res.json(user);
});

module.exports = router;
