const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const tripRoutes = require("./routes/trips");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/trips", tripRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("GlobeTrotter Backend Running 🚀");
});

// Start server
app.listen(3000, () => {
  console.log("✅ Server running on http://localhost:3000");
});
