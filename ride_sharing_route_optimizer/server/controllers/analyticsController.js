const Ride = require("../models/Ride");
const Analytics = require("../models/Analytics");
const {
  findShortestRoute,
  findFastestRoute,
  findCheapestRoute,
} = require("../algorithms/dijkstra");
const { locationLabels } = require("../data/cityGraph");
const { mergePaths } = require("../utils/sharedRideMatcher");

exports.getAnalytics = async (req, res) => {
  try {
    let analytics = await Analytics.findOne();

    if (!analytics) {
      const totalRides = await Ride.countDocuments();
      const sharedRides = await Ride.countDocuments({ rideType: "shared" });
      const agg = await Ride.aggregate([
        {
          $group: {
            _id: null,
            avgFare: { $avg: "$fare" },
            avgDistance: { $avg: "$distance" },
          },
        },
      ]);

      analytics = {
        totalRides,
        sharedRides,
        averageFare: Math.round((agg[0]?.avgFare || 0) * 100) / 100,
        averageDistance: Math.round((agg[0]?.avgDistance || 0) * 100) / 100,
        popularRoutes: [],
        dailyRideCount: [],
      };
    } else {
      analytics = analytics.toObject();
      analytics.averageFare = Math.round(analytics.averageFare * 100) / 100;
      analytics.averageDistance =
        Math.round(analytics.averageDistance * 100) / 100;
    }

    res.json(analytics);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getCostReport = async (req, res) => {
  try {
    const { pickup, destination } = req.query;

    if (!pickup || !destination) {
      return res.status(400).json({
        error: "pickup and destination query params are required",
      });
    }

    if (!locationLabels[pickup] || !locationLabels[destination]) {
      return res.status(400).json({ error: "Invalid locations" });
    }

    const solo = findShortestRoute(pickup, destination);
    const fastest = findFastestRoute(pickup, destination);
    const cheapest = findCheapestRoute(pickup, destination);

    if (!solo) {
      return res.status(404).json({ error: "No route found" });
    }

    const sharedMatch = mergePaths(solo.path, pickup, destination);
    const sharedFare = sharedMatch.sharedFare || Math.round(solo.fare * 0.65);
    const savingsPercent = Math.round(
      ((solo.fare - sharedFare) / solo.fare) * 100
    );

    const report = {
      pickup,
      destination,
      pickupLabel: locationLabels[pickup],
      destinationLabel: locationLabels[destination],
      comparison: [
        {
          type: "Solo Ride",
          distance: solo.distance,
          time: solo.time,
          fare: solo.fare,
          route: solo.path,
          savingsPercent: 0,
        },
        {
          type: "Shared Ride",
          distance: sharedMatch.soloDistance || solo.distance,
          time: sharedMatch.sharedTime || solo.time + 5,
          fare: sharedFare,
          route: sharedMatch.mergedRoute || solo.path,
          savingsPercent,
        },
        {
          type: "Optimized (Fastest)",
          distance: fastest.distance,
          time: fastest.time,
          fare: fastest.fare,
          route: fastest.path,
          savingsPercent: Math.round(
            ((solo.fare - fastest.fare) / solo.fare) * 100
          ),
        },
        {
          type: "Optimized (Cheapest)",
          distance: cheapest.distance,
          time: cheapest.time,
          fare: cheapest.fare,
          route: cheapest.path,
          savingsPercent: Math.round(
            ((solo.fare - cheapest.fare) / solo.fare) * 100
          ),
        },
      ],
      bestSavings: savingsPercent,
      currency: "INR",
    };

    res.json(report);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
