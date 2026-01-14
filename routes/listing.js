const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const { validateListing, isLoggedIn, isOwner } = require("../middleware.js");
const listingController = require("../controllers/listing.js");
const multer  = require('multer');
const { storage } = require('../cloudConfig.js');
const upload = multer({ storage: storage });  // Use cloudinary storage, not 'uploads/' folder

router
  .route("/")
  .get(wrapAsync(listingController.index)) // index route to display all listings
  .post(
    isLoggedIn,
    validateListing,
    upload.single("listing[image][url]"),
    wrapAsync(listingController.createNewListing)
  ); // create route to add a new listing

// new route
router.get(
  "/new",
  isLoggedIn,
  wrapAsync(listingController.renderNewListingForm)
);

router
  .route("/:id")
  .get(wrapAsync(listingController.showSpecificListing))  // show route to display a specific listing
  .put(
    isLoggedIn,
    validateListing,
    upload.single("listing[image][url]"),
    isOwner,
    wrapAsync(listingController.updateListing)
  )  // update route to handle the edit form submission
  .delete(
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.destroyListing)
  );  // delete route to remove a listing

// edit route to update a listing
router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.editListingForm)
);

module.exports = router;
