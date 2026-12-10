const express = require("express");
const store = require("../db/store");

const router = express.Router();

// Checked before EMAIL_PATTERN, which is slow enough on very long input to
// block the server. 254 is the longest valid email address.
const MAX_EMAIL_LENGTH = 254;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Returns a message describing what is wrong with the body, or null if it is valid.
function findUpdateError(body) {
  // body is undefined if no body parser handled the request.
  const { name, email } = body || {};

  if (typeof name !== "string" || !name.trim()) {
    return "name is required and must be a non-empty string";
  }

  if (
    typeof email !== "string" ||
    email.length > MAX_EMAIL_LENGTH ||
    !EMAIL_PATTERN.test(email.trim())
  ) {
    return "email is required and must be a valid email address";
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

// PUT /users/:id — replace a user's name and email; both are required
router.put("/:id", (req, res) => {
  const error = findUpdateError(req.body);

  if (error) {
    return res.status(400).json({ error });
  }

  const id = Number(req.params.id);
  const user = store.updateUser(id, {
    name: req.body.name.trim(),
    email: req.body.email.trim(),
  });

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  res.json(user);
});

module.exports = router;
