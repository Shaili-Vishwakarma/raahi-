const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const { validateListing, isLoggedIn, isOwner } = require("../middleware.js");
const listingController = require("../controllers/listing.js");
const multer  = require('multer');
const { storage } = require('../cloudConfig.js');
const upload = multer({ storage: storage });

// Category filter route - must be before /:id
router.get("/category/:cat", wrapAsync(listingController.filterByCategory));

router
  .route("/")
  .get(wrapAsync(listingController.index))
  .post(
    isLoggedIn,
    validateListing,
    upload.single("listing[image][url]"),
    wrapAsync(listingController.createNewListing)
  );

// new route
router.get("/new", isLoggedIn, wrapAsync(listingController.renderNewListingForm));

router
  .route("/:id")
  .get(wrapAsync(listingController.showSpecificListing))
  .put(
    isLoggedIn,
    validateListing,
    upload.single("listing[image][url]"),
    isOwner,
    wrapAsync(listingController.updateListing)
  )
  .delete(isLoggedIn, isOwner, wrapAsync(listingController.destroyListing));

// edit route
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingController.editListingForm));

// Save / unsave listing (wishlist toggle)
const dashboardController = require('../controllers/dashboard.js');
router.post("/:id/save", isLoggedIn, wrapAsync(dashboardController.toggleSave));

module.exports = router;
