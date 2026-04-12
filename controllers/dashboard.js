const User = require('../models/user.js');
const Listing = require('../models/listing.js');
const Review = require('../models/review.js');

// GET /dashboard
module.exports.renderDashboard = async (req, res) => {
  const user = await User.findById(req.user._id)
    .populate('savedListings');

  // My listings
  const myListings = await Listing.find({ owner: req.user._id });

  // My reviews
  const myReviews = await Review.find({ author: req.user._id })
    .populate('listing');

  res.render('dashboard', {
    user,
    myListings,
    myReviews,
    savedListings: user.savedListings || []
  });
};

// POST /listings/:id/save  — toggle save/unsave
module.exports.toggleSave = async (req, res) => {
  const { id } = req.params;
  const user = await User.findById(req.user._id);

  const alreadySaved = user.savedListings.some(
    savedId => savedId.toString() === id
  );

  if (alreadySaved) {
    user.savedListings = user.savedListings.filter(
      savedId => savedId.toString() !== id
    );
    await user.save();
    return res.json({ saved: false, message: 'Removed from wishlist' });
  } else {
    user.savedListings.push(id);
    await user.save();
    return res.json({ saved: true, message: 'Added to wishlist' });
  }
};
