const express = require("express");
const { authenticate } = require("../middlewares/authMiddleware");
const { submitReview } = require("../controllers/reviewController");

const router = express.Router();

router.post("/reviews", authenticate, submitReview);

module.exports = router