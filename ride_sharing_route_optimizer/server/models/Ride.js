const mongoose = require("mongoose");

const rideSchema = new mongoose.Schema(
  {
    pickup: { type: String, required: true, index: true },
    destination: { type: String, required: true, index: true },
    distance: { type: Number, required: true },
    time: { type: Number, required: true },
    fare: { type: Number, required: true },
    rideType: { type: String, enum: ["solo", "shared"], default: "solo" },
    priority: { type: String, enum: ["distance", "time", "fare"], default: "distance" },
    route: [{ type: String }],
    passengerName: { type: String, default: "Guest" },
  },
  { timestamps: true }
);

rideSchema.index({ createdAt: -1 });
rideSchema.index({ pickup: 1, destination: 1 });

module.exports = mongoose.model("Ride", rideSchema);
