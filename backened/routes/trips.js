const express = require("express");
const fs = require("fs");

const router = express.Router();
const TRIPS_FILE = "./data/trips.json";

// Read trips
function readTrips() {
  return JSON.parse(fs.readFileSync(TRIPS_FILE, "utf-8"));
}

// Save trips
function saveTrips(trips) {
  fs.writeFileSync(TRIPS_FILE, JSON.stringify(trips, null, 2));
}

/* SAVE TRIP */
router.post("/save", (req, res) => {
  const { userId, stops } = req.body;

  const trips = readTrips();

  trips.push({
    id: Date.now(),
    userId,
    stops,
    createdAt: new Date()
  });

  saveTrips(trips);
  res.json({ message: "Trip saved successfully" });
});

module.exports = router;

      