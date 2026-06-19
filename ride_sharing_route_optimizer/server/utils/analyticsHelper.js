const Ride = require("../models/Ride");
const Analytics = require("../models/Analytics");

async function updateAnalytics(ride) {
  let analytics = await Analytics.findOne();
  if (!analytics) {
    analytics = new Analytics();
  }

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

  const popularRoutes = await Ride.aggregate([
    {
      $group: {
        _id: { pickup: "$pickup", destination: "$destination" },
        count: { $sum: 1 },
      },
    },
    { $sort: { count: -1 } },
    { $limit: 5 },
    {
      $project: {
        _id: 0,
        pickup: "$_id.pickup",
        destination: "$_id.destination",
        count: 1,
      },
    },
  ]);

  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const dailyRideCount = await Ride.aggregate([
    { $match: { createdAt: { $gte: thirtyDaysAgo } } },
    {
      $group: {
        _id: {
          $dateToString: { format: "%Y-%m-%d", date: "$createdAt" },
        },
        count: { $sum: 1 },
        shared: {
          $sum: { $cond: [{ $eq: ["$rideType", "shared"] }, 1, 0] },
        },
      },
    },
    { $sort: { _id: 1 } },
    {
      $project: {
        _id: 0,
        date: "$_id",
        count: 1,
        shared: 1,
      },
    },
  ]);

  analytics.totalRides = totalRides;
  analytics.sharedRides = sharedRides;
  analytics.averageFare = agg[0]?.avgFare || 0;
  analytics.averageDistance = agg[0]?.avgDistance || 0;
  analytics.popularRoutes = popularRoutes;
  analytics.dailyRideCount = dailyRideCount;
  await analytics.save();
}

module.exports = { updateAnalytics };
