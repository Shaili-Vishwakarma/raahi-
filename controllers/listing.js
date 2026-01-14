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
  const listings = await Listing.find({});
  res.render('listings/index', { listings });
}

module.exports.renderNewListingForm = async (req, res) => {
  res.render('listings/new');
}

module.exports.showSpecificListing = async (req, res) => {
  const listing = await Listing.findById(req.params.id).populate({path:'review', populate: {path: "author"}}).populate('owner');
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
  
  res.render('listings/show', { listing, lng, lat });
}

module.exports.createNewListing = async (req, res) => {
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
  
  if(typeof req.file !== "undefined") {
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = {filename, url};
  }
  
  // Update geocoding if location or country changed
  const geoData = await geocode(listing.location, listing.country);
  listing.geometry = {
    type: 'Point',
    coordinates: geoData.coordinates
  };
  
  await listing.save();
  
  if (!listing) {
    throw new ExpressError(404, "Listing not found!");
  }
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