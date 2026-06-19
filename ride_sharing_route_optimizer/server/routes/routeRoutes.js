const express = require("express");
const {
  optimizeRoute,
  matchSharedRide,
} = require("../controllers/routeController");

const router = express.Router();
router.post("/optimize", optimizeRoute);
router.post("/match-shared", matchSharedRide);

module.exports = router;
