const express = require("express");
const {
  getAnalytics,
  getCostReport,
} = require("../controllers/analyticsController");

const router = express.Router();
router.get("/", getAnalytics);
router.get("/cost-report", getCostReport);

module.exports = router;
