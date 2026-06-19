const Ride = require("../models/Ride");
const { updateAnalytics } = require("../utils/analyticsHelper");
const { locationLabels } = require("../data/cityGraph");

exports.getRides = async (req, res) => {
  try {
    const rides = await Ride.find().sort({ createdAt: -1 }).limit(100);
    res.json(rides);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createRide = async (req, res) => {
  try {
    const {
      pickup,
      destination,
      distance,
      time,
      fare,
      rideType = "solo",
      priority = "distance",
      route = [],
      passengerName = "Guest",
    } = req.body;

    if (!pickup || !destination) {
      return res.status(400).json({ error: "pickup and destination are required" });
    }

    const ride = await Ride.create({
      pickup,
      destination,
      distance,
      time,
      fare,
      rideType,
      priority,
      route,
      passengerName,
    });

    await updateAnalytics(ride);
    res.status(201).json(ride);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getRideById = async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.id);
    if (!ride) return res.status(404).json({ error: "Ride not found" });
    res.json(ride);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getLocations = (req, res) => {
  res.json(
    Object.entries(locationLabels).map(([id, label]) => ({ id, label }))
  );
};
