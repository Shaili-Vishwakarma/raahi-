const express = require('express');
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const { validateReview, isLoggedIn, isReviewAuthor } = require('../middleware.js');
const reviewController = require("../controllers/review.js");

// Post review
router.post("/", validateReview, isLoggedIn, wrapAsync(reviewController.postReview));

// Delete review
router.delete("/:reviewId", isLoggedIn, isReviewAuthor, wrapAsync(reviewController.deleteReview));

// Toggle helpful vote
router.post("/:reviewId/helpful", isLoggedIn, wrapAsync(reviewController.toggleHelpful));

module.exports = router;
