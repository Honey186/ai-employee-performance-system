const express = require("express");
const protect = require("../middleware/authMiddleware");

const {
  getRecommendation
} = require("../controllers/aiController");

const router = express.Router();

router.post("/recommend", protect, getRecommendation);

module.exports = router;