const mongoose = require("mongoose");

const analyticsSchema = new mongoose.Schema(
  {
    totalRides: { type: Number, default: 0 },
    sharedRides: { type: Number, default: 0 },
    averageFare: { type: Number, default: 0 },
    averageDistance: { type: Number, default: 0 },
    popularRoutes: [
      {
        pickup: String,
        destination: String,
        count: Number,
      },
    ],
    dailyRideCount: [
      {
        date: String,
        count: Number,
        shared: Number,
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Analytics", analyticsSchema);
