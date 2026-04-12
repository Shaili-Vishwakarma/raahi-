const Listing = require('../models/listing.js');
const Review = require('../models/review.js');
const ExpressError = require("../utils/ExpressError.js");

module.exports.postReview = async (req, res) => {
  const listing = await Listing.findById(req.params.id);
  if (!listing) throw new ExpressError(404, "Listing not found!");

  const newReview = new Review(req.body.review);
  newReview.author = req.user._id;
  newReview.listing = listing._id;
  await newReview.save();

  await Listing.findByIdAndUpdate(req.params.id, { $push: { review: newReview._id } });

  // Update average rating
  await listing.populate('review');
  const total = listing.review.reduce((sum, r) => sum + (r.rating || 0), 0);
  listing.averageRating = listing.review.length
    ? Math.round((total / listing.review.length) * 10) / 10
    : 0;
  await listing.save();

  req.flash("success", "Review added!");
  res.redirect(`/listings/${listing._id}`);
};

module.exports.deleteReview = async (req, res) => {
  const { id, reviewId } = req.params;
  await Listing.findByIdAndUpdate(id, { $pull: { review: reviewId } });
  await Review.findByIdAndDelete(reviewId);

  // Recalculate average rating
  const listing = await Listing.findById(id).populate('review');
  if (listing) {
    const total = listing.review.reduce((sum, r) => sum + (r.rating || 0), 0);
    listing.averageRating = listing.review.length
      ? Math.round((total / listing.review.length) * 10) / 10
      : 0;
    await listing.save();
  }

  req.flash("success", "Review deleted!");
  res.redirect(`/listings/${id}`);
};

// Toggle helpful vote (Phase 8)
module.exports.toggleHelpful = async (req, res) => {
  const { reviewId } = req.params;
  const userId = req.user._id;
  const review = await Review.findById(reviewId);
  if (!review) return res.json({ error: 'Review not found' });

  const alreadyVoted = review.helpfulBy.some(id => id.toString() === userId.toString());
  if (alreadyVoted) {
    review.helpfulBy.pull(userId);
    review.helpfulVotes = Math.max(0, review.helpfulVotes - 1);
  } else {
    review.helpfulBy.push(userId);
    review.helpfulVotes += 1;
  }
  await review.save();
  res.json({ helpfulVotes: review.helpfulVotes, voted: !alreadyVoted });
};
