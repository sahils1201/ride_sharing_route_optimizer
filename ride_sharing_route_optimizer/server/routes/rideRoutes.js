const express = require("express");
const {
  getRides,
  createRide,
  getRideById,
  getLocations,
} = require("../controllers/rideController");

const router = express.Router();
router.get("/", getRides);
router.post("/", createRide);
router.get("/locations", getLocations);
router.get("/:id", getRideById);

module.exports = router;
