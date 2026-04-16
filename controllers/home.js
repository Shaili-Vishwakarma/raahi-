const Listing = require('../models/listing.js');
const Experience = require('../models/experience.js');
const Post = require('../models/post.js');

module.exports.renderHome = async (req, res) => {
    const { lat, lng } = req.query;

    // Popular stays
    const popularStays = await Listing.find({ category: 'stay' })
        .sort({ averageRating: -1 }).limit(6);

    // Top food spots
    const topFood = await Listing.find({ category: 'food' })
        .sort({ averageRating: -1 }).limit(6);

    // Latest experiences
    const latestExperiences = await Experience.find({})
        .sort({ createdAt: -1 }).limit(6).populate('guide', 'username');

    // Recent travel stories
    const recentPosts = await Post.find({})
        .sort({ createdAt: -1 }).limit(6).populate('author', 'username');

    // Location-based recommendations (if geo provided)
    let nearbyAll = [];
    if (lat && lng && !isNaN(lat) && !isNaN(lng)) {
        nearbyAll = await Listing.find({
            geometry: {
                $nearSphere: {
                    $geometry: { type: 'Point', coordinates: [parseFloat(lng), parseFloat(lat)] },
                    $maxDistance: 10000
                }
            }
        }).limit(8);
    }

    res.render('home', {
        popularStays,
        topFood,
        latestExperiences,
        recentPosts,
        nearbyAll,
        hasGeo: !!(lat && lng)
    });
};
