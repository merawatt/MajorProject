const express = require("express");
const router = express.Router({ mergeParams: true }); 
const wrapAsync = require("../utils/wrapAsync.js");
const multer = require("multer");
const { isLoggedIn, isOwner  } = require("../middleware.js");
const {storage} = require("../cloudConfig");
const upload = multer({storage});
const {validateListing} = require("../middleware.js");
const listingController = require("../controllers/listing.js");

 
// Index route , Create route

router.route("/").get(wrapAsync(listingController.index)).post(
  isLoggedIn,
  upload.single("image"),
  validateListing,
  wrapAsync(listingController.createListing)
);

// New route
router.get("/new", isLoggedIn, listingController.renderNewForm);

// Update route, Show route, Delete route

router.route("/:id").get(wrapAsync(listingController.showListing)).put(isLoggedIn, 
  isOwner, 
  upload.single("image"), 
  validateListing, 
  wrapAsync(listingController.updateListing)
).delete( isLoggedIn, isOwner,
wrapAsync(listingController.destroyListing)
);


// Edit route
router.get(
  "/:id/edit",
  isLoggedIn, isOwner,
  wrapAsync(listingController.renderEditForm)
);
 

module.exports = router;
