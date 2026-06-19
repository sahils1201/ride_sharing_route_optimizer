require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const graphRoutes = require("./routes/graphRoutes");
const routeRoutes = require("./routes/routeRoutes");
const rideRoutes = require("./routes/rideRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");

const app = express();

app.use(
  cors({
    origin: [
      process.env.CLIENT_URL || "http://localhost:5173",
      "http://localhost:5173",
      "http://localhost:5174",
    ],
    credentials: true,
  })
);
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    mongodb: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  });
});

app.use("/api/graph", graphRoutes);
app.use("/api/routes", routeRoutes);
app.use("/api/rides", rideRoutes);
app.use("/api/analytics", analyticsRoutes);
app.get("/api/cost-report", require("./controllers/analyticsController").getCostReport);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

module.exports = app;
