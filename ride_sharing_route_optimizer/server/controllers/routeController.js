const { optimizeRoute } = require("../algorithms/dijkstra");
const { locationLabels } = require("../data/cityGraph");
const routeCache = require("../utils/cache");
const { mergePaths, findMatches } = require("../utils/sharedRideMatcher");
const Ride = require("../models/Ride");

exports.optimizeRoute = async (req, res) => {
  try {
    const { pickup, destination, priority = "distance", rideType = "solo" } = req.body;

    if (!pickup || !destination) {
      return res.status(400).json({ error: "pickup and destination are required" });
    }

    if (!locationLabels[pickup] || !locationLabels[destination]) {
      return res.status(400).json({ error: "Invalid pickup or destination node" });
    }

    let result = routeCache.get(pickup, destination, priority);
    if (!result) {
      result = optimizeRoute(pickup, destination, priority);
      if (!result) {
        return res.status(404).json({ error: "No route found between locations" });
      }
      routeCache.set(pickup, destination, priority, result);
    }

    const response = {
      ...result,
      pickup,
      destination,
      pickupLabel: locationLabels[pickup],
      destinationLabel: locationLabels[destination],
      priority,
      rideType,
      cached: !!routeCache.get(pickup, destination, priority),
    };

    if (rideType === "shared") {
      const activeRides = await Ride.find({ rideType: "shared" })
        .sort({ createdAt: -1 })
        .limit(10);
      const matches = findMatches(activeRides, pickup, destination);
      const match = mergePaths(result.path, pickup, destination);
      response.sharedRide = {
        ...match,
        availableMatches: matches.length,
      };
      if (match.compatible) {
        response.fare = match.sharedFare;
        response.savingsPercent = match.savingsPercent;
      }
    }

    res.json(response);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.matchSharedRide = async (req, res) => {
  try {
    const { pickup, destination, driverRoute } = req.body;

    if (!pickup || !destination) {
      return res.status(400).json({ error: "pickup and destination are required" });
    }

    let route = driverRoute;
    if (!route) {
      const optimized = optimizeRoute(pickup, destination, "distance");
      if (!optimized) {
        return res.status(404).json({ error: "No route found" });
      }
      route = optimized.path;
    }

    const match = mergePaths(route, pickup, destination);
    const activeRides = await Ride.find({ rideType: "shared" }).limit(20);
    const matches = findMatches(activeRides, pickup, destination);

    res.json({ match, matches });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
