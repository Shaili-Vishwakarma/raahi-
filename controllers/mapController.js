const Listing = require('../models/listing.js');

// GET /map
module.exports.renderMapPage = async (req, res) => {
  // Fetch all listings that have real coordinates
  const listings = await Listing.find({
    'geometry.coordinates': { $ne: [0, 0] }
  }).select('title location country category priceRange averageRating price geometry image isVerified');

  // Pass as JSON string for the frontend map script
  res.render('map', { listingsJson: JSON.stringify(listings), mapPage: true });
};
