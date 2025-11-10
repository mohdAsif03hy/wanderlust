const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const { isLoggedIn, isOwner, validatelisting } = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer  = require('multer');
const {storage}= require("../cloudConfig.js");
const upload = multer({ storage});


// 🌟 1️⃣ New listing form route (must come BEFORE any :id route)
router.get("/new", isLoggedIn, listingController.renderNewForm);

// 🌟 2️⃣ Index + Create
router
  .route("/")
  .get(wrapAsync(listingController.index)) // Show all listings
  .post(isLoggedIn,upload.single("listing[image]"),validatelisting, wrapAsync(listingController.createListing)); // Create new listing


// 🌟 3️⃣ Edit route (also before :id)
router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.renderEditForm)
);

// 🌟 4️⃣ Show / Update / Delete (all dynamic routes LAST)
router
  .route("/:id")
  .get(wrapAsync(listingController.showListing))
  .put(isLoggedIn, isOwner,upload.single("listing[image]"),validatelisting, wrapAsync(listingController.updateListing))
  .delete(isLoggedIn, isOwner, wrapAsync(listingController.destroyListing));

module.exports = router;

// index route
// router.get("/", wrapAsync(listingController.index));

// show route
// router.get("/:id", wrapAsync(listingController.showListing));

// create raoute
// router.post(
//   "/",
//   validatelisting,isLoggedIn,wrapAsync(listingController.createListing)
// );

// update route
// router.put(
//   "/:id",isLoggedIn,isOwner,wrapAsync(listingController.updateListing)
// );
// delete route
// router.delete(
//   "/:id",isLoggedIn,isOwner,wrapAsync(listingController.destroyListing)
// );
