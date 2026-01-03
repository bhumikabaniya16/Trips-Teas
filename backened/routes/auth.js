const express = require("express");
const fs = require("fs");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const router = express.Router();
const USERS_FILE = "./data/users.json";

// Read users
function readUsers() {
  return JSON.parse(fs.readFileSync(USERS_FILE, "utf-8"));
}

// Save users
function saveUsers(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

/* SIGNUP */
router.post("/signup", (req, res) => {
  const { email, password } = req.body;

  const users = readUsers();
  const exists = users.find(u => u.email === email);

  if (exists) {
    return res.status(400).json({ error: "User already exists" });
  }

  const hashedPassword = bcrypt.hashSync(password, 10);

  users.push({
    id: Date.now(),
    email,
    password: hashedPassword
  });

  saveUsers(users);
  res.json({ message: "Signup successful" });
});

/* LOGIN */
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  const users = readUsers();
  const user = users.find(u => u.email === email);

  if (!user) {
    return res.status(401).json({ error: "User not found" });
  }

  const valid = bcrypt.compareSync(password, user.password);
  if (!valid) {
    return res.status(401).json({ error: "Wrong password" });
  }

  const token = jwt.sign({ id: user.id }, "SECRET_KEY");

  res.json({
    message: "Login successful",
    userId: user.id,
    token
  });
});

module.exports = router;
