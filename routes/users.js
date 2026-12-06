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

// PUT /users/:id — replace name and email; 400 on invalid input, 404 if missing
router.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  const { name, email } = req.body || {};

  const isText = (v) => typeof v === "string" && v.trim() !== "";
  // shortcut: structural check only (x@y.z), not full RFC 5322; upgrade if stricter rules are needed
  const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  if (!isText(name) || !isText(email) || !isEmail(email)) {
    return res.status(400).json({
      error: "name and email must be non-empty strings, and email must be valid",
    });
  }

  const user = store.updateUser(id, { name, email });

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  res.json(user);
});

module.exports = router;
