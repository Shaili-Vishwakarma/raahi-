const Listing = require('../models/listing.js');
const ExpressError = require("../utils/ExpressError.js");

// Geocoding function using Nominatim with proper headers and error handling
const geocode = async (location, country) => {
  try {
    const query = `${location}, ${country}`;
    const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=1`, {
      headers: {
        'User-Agent': 'AirbnbClone/1.0 (contact@yourwebsite.com)', // Replace with your actual contact
        'Accept': 'application/json',
        'Accept-Language': 'en'
      }
    });
    
    if (!response.ok) {
      console.warn(`Geocoding API error: ${response.status} for query: ${query}`);
      // Return default coordinates instead of throwing error
      return { coordinates: [78.9629, 20.5937], display_name: query }; // India center
    }
    
    const data = await response.json();
    
    if (data && data.length > 0) {
      return {
        coordinates: [parseFloat(data[0].lon), parseFloat(data[0].lat)],
        display_name: data[0].display_name
      };
    }
    
    // If no results found, return default coordinates
    return { coordinates: [78.9629, 20.5937], display_name: query };
  } catch (error) {
    console.error('Geocoding error:', error.message);
    // Return default coordinates for India center
    return { coordinates: [78.9629, 20.5937], display_name: `${location}, ${country}` };
  }
};


module.exports.index = async (req, res) => {
  const { category, search, lat, lng, page = 1 } = req.query;
  const LIMIT = 12;
  let query = {};

  if (category && category !== 'all') query.category = category;

  if (search && search.trim() !== '') {
    const regex = new RegExp(search.trim(), 'i');
    query.$or = [
      { title: regex }, { location: regex },
      { country: regex }, { description: regex }, { placeType: regex }
    ];
  }

  let listings, totalPages = 1;

  if (lat && lng && !isNaN(lat) && !isNaN(lng)) {
    // Geo search — paginate manually
    const all = await Listing.find({
      ...query,
      geometry: {
        $nearSphere: {
          $geometry: { type: 'Point', coordinates: [parseFloat(lng), parseFloat(lat)] },
          $maxDistance: 50000
        }
      }
    }).limit(40);
    listings = all;
  } else {
    const result = await Listing.paginate(query, {
      page: parseInt(page),
      limit: LIMIT,
      sort: { createdAt: -1 }
    });
    listings = result.docs;
    totalPages = result.totalPages;
  }

  res.render('listings/index', {
    listings,
    category: category || 'all',
    search: search || '',
    geoSearch: !!(lat && lng),
    currentPage: parseInt(page),
    totalPages,
    fullWidth: true
  });
}

module.exports.renderNewListingForm = async (req, res) => {
  res.render('listings/new');
}

module.exports.filterByCategory = async (req, res) => {
  const { cat } = req.params;
  const validCats = ['stay', 'food', 'tourist', 'shopping', 'emergency', 'travel'];
  const query = validCats.includes(cat) ? { category: cat } : {};
  const listings = await Listing.find(query);
  res.render('listings/index', {
    listings, category: cat, search: '',
    fullWidth: true, currentPage: 1, totalPages: 1, geoSearch: false
  });
}

module.exports.showSpecificListing = async (req, res) => {
  const listing = await Listing.findById(req.params.id)
    .populate({ path: 'review', populate: { path: 'author' } })
    .populate('owner');

  if (!listing) {
    req.flash("error", "The requested listing does not exist");
    return res.redirect("/listings");
  }

  // Populate savedListings on currUser so save button knows state
  if (req.user) {
    await req.user.populate('savedListings');
    res.locals.currUser = req.user;
  }

  let lng = 78.9629;
  let lat = 20.5937;
  if (listing.geometry && listing.geometry.coordinates && Array.isArray(listing.geometry.coordinates)) {
    lng = listing.geometry.coordinates[0];
    lat = listing.geometry.coordinates[1];
  }

  // Increment view count
  await Listing.findByIdAndUpdate(req.params.id, { $inc: { views: 1 } });

  // Nearby places within 5km (only if listing has real coordinates)
  let nearbyPlaces = [];
  const hasCoords = lng !== 78.9629 || lat !== 20.5937;
  if (hasCoords) {
    nearbyPlaces = await Listing.find({
      _id: { $ne: listing._id },
      geometry: {
        $nearSphere: {
          $geometry: { type: 'Point', coordinates: [lng, lat] },
          $maxDistance: 5000  // 5km in metres
        }
      }
    }).limit(6);
  }

  res.render('listings/show', { listing, lng, lat, nearbyPlaces });
}

module.exports.createNewListing = async (req, res) => {
  if (!req.file) {
    req.flash("error", "Please upload an image for the listing");
    return res.redirect("/listings/new");
  }
  let url = req.file.path;
  let filename = req.file.filename;
  const newListing = new Listing(req.body.listing);
  newListing.owner = req.user._id;
  newListing.image = {filename, url};
  
  // Geocode the location
  const geoData = await geocode(newListing.location, newListing.country);
  newListing.geometry = {
    type: 'Point',
    coordinates: geoData.coordinates
  };
  
  await newListing.save();
  req.flash("success", "New Listing created!");
  res.redirect(`/listings`);
}

module.exports.editListingForm = async (req, res) => {
  const listing = await Listing.findById(req.params.id);
  if (!listing) {
    req.flash("error", "The requested listing does not exits");
    return res.redirect("/listings");
  }
  
  // Prepare coordinates for frontend
  let lng = 78.9629; // Default longitude (India center)
  let lat = 20.5937; // Default latitude (India center)
  
  if (listing.geometry && listing.geometry.coordinates && Array.isArray(listing.geometry.coordinates)) {
    lng = listing.geometry.coordinates[0];
    lat = listing.geometry.coordinates[1];
  }
  
  let originalImageUrl = listing.image.url;
  originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250/e_blur:50");
  res.render('listings/edit', { listing, originalImageUrl, lng, lat });
}

module.exports.updateListing = async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findByIdAndUpdate(id, req.body.listing, { runValidators: true, new: true });

  if (!listing) {
    throw new ExpressError(404, "Listing not found!");
  }

  if (typeof req.file !== "undefined") {
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = {filename, url};
  }

  const geoData = await geocode(listing.location, listing.country);
  listing.geometry = { type: 'Point', coordinates: geoData.coordinates };
  await listing.save();

  req.flash("success", "Listing updated successfully!");
  res.redirect(`/listings/${listing._id}`);
}

module.exports.destroyListing = async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findByIdAndDelete(id);
  if (!listing) {
    throw new ExpressError(404, "Listing not found!");
  }
  req.flash("success", "Listing Deleted!");
  res.redirect('/listings');
}