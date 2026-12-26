const express = require("express");
const store = require("../db/store");

const router = express.Router();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Returns an error message if the body isn't a valid user, or null if it is
function validateUser({ name, email }) {
  if (!name || !email) {
    return "name and email are required";
  }

  if (![name, email].every((v) => typeof v === "string" && v.trim())) {
    return "name and email must be non-empty strings";
  }

  if (!EMAIL_PATTERN.test(email)) {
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

// PUT /users/:id — update a user; name and email are required
router.put("/:id", (req, res) => {
  const error = validateUser(req.body);

  if (error) {
    return res.status(400).json({ error });
  }

  const id = Number(req.params.id);
  const { name, email } = req.body;
  const user = store.updateUser(id, { name, email });

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  res.json(user);
});

module.exports = router;
