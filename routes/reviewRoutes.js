const express = require("express");
const router = express.Router();

const reviewHandler = require("../handlers/reviewHandler");

router.get("/", reviewHandler.getAllReviews);
router.post("/", reviewHandler.createReview);

module.exports = router;