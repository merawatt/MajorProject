const Listing = require("../models/listing");
const Razorpay = require('razorpay');
const crypto = require('crypto');
const { cloudinary } = require("../cloudConfig");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const mapToken = process.env.MAPBOX_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken }); 

module.exports.index = async (req, res) => {
  const { search } = req.query;

  let query = {};
  if (search) {
    query = { $text: { $search: search } };
  }
  const allUsers = await Listing.find(query);
  res.render("listings/index.ejs", { allUsers, search });
};

module.exports.renderNewForm = (req, res) => {
  res.render("listings/new.ejs");
};

module.exports.uploadImage = async (req, res) => {
  try {
    console.log('req.file:', req.file);
    if (!req.file) {
      return res.status(400).json({ error: 'No image file provided' });
    }
    
    const { path: filePath, filename } = req.file;
    console.log('File path:', filePath);
    console.log('Filename:', filename);
    
    if (!filePath) {
      return res.status(400).json({ error: 'File path is missing' });
    }
    
    // Upload to cloudinary
    const result = await cloudinary.uploader.upload(filePath, {
      folder: "Vacations_DEV",
    });
    
    // Clean up the temp file
    require('fs').unlinkSync(filePath);
    
    res.json({
      url: result.secure_url,
      filename: result.public_id
    });
  } catch (error) {
    console.error('Image upload error:', error);
    res.status(500).json({ error: 'Image upload failed' });
  }
};

module.exports.renderPaymentPage = (req, res) => {
  res.render("listings/payment.ejs");
};

module.exports.renderBookPage = async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);
  if (!listing) {
    req.flash("error", "Listing does not exist!");
    return res.redirect("/listings");
  }
  res.render("listings/book.ejs", { listing });
};

module.exports.showListing = async (req, res) => {
  const { id } = req.params;
  const user = await Listing.findById(id)
    .populate("owner")
    .populate({ path: "reviews", populate: { path: "author" } });
  if (!user) {
    req.flash("error", "Listing does not exist!");
    return res.redirect("/listings");
  }
  res.render("listings/show.ejs", { user });
};

module.exports.createListing = async (req, res, next) => {
  if (!req.file) {
    return res.redirect("/listings/new");
  }

let response = await geocodingClient.forwardGeocode({
    query: req.body.listing.location,
    limit: 1
  })
  .send();
  let url = req.file.path;
  let filename = req.file.filename;

  const newListing = new Listing(req.body.listing);
  newListing.owner = req.user._id;
  newListing.image = { filename, url };
  newListing.geometry = response.body.features[0].geometry;
  await newListing.save();
  req.flash("success", "New listing created!");
  res.redirect("/listings");
};

module.exports.renderEditForm = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await Listing.findById(id);

    if (!user) {
      req.flash("error", "Listing does not exist!");
      return res.redirect("/listings");
    }

    res.render("listings/edit.ejs", { user });
  } catch (error) {
    req.flash("error", "Something went wrong. Please try again.");
    res.redirect("/listings");
  }
};

const razorpayInstance = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID, // Add your Razorpay Key ID
  key_secret: process.env.RAZORPAY_KEY_SECRET // Add your Razorpay Secret
});

const initiatePayment = async (req, res) => {
  const { amount, currency } = req.body;

  if (!amount || isNaN(amount)) {
    return res.status(400).json({ success: false, message: "Invalid amount" });
  }

  const options = {
    amount: amount * 100, // paise
    currency: currency || "INR",
    receipt: `receipt_${Date.now()}`,
  };

  const order = await razorpayInstance.orders.create(options);

  res.json({
    order: {
      id: order.id,
      currency: order.currency,
      amount: order.amount,
    },
  });
};


const verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, listingData, bookingData } = req.body;
    const body = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSignature = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest('hex');
    const isAuth = expectedSignature === razorpay_signature;

    if (isAuth && bookingData) {
      req.flash('success', 'Booking confirmed successfully!');
      return res.json({ status: 'success', redirect: '/listings' });
    }

    if (isAuth && listingData) {
      // Create the listing after successful payment
      const { listing, image } = listingData;
      
      // Get location coordinates
      let response = await geocodingClient.forwardGeocode({
        query: listing.location,
        limit: 1
      }).send();
      
      const newListing = new Listing(listing);
      newListing.owner = req.user._id;
      newListing.image = image;
      newListing.geometry = response.body.features[0].geometry;
      await newListing.save();
      
      req.flash('success', 'New listing created successfully!');
      return res.json({ status: 'success', redirect: '/listings' });
    }

    res.status(400).json({ status: 'failure' });
  } catch (error) {
    console.error('Payment verification error:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

module.exports.initiatePayment = initiatePayment;
module.exports.verifyPayment = verifyPayment;

module.exports.updateListing = async (req, res) => {
  try {
    const { id } = req.params;
    const listing = await Listing.findById(id);

    if (!listing) {
      req.flash("error", "Listing does not exist!");
      return res.redirect("/listings");
    }

    if (req.file) {
      if (listing.image && listing.image.filename) {
        try {
          await cloudinary.uploader.destroy(listing.image.filename);
        } catch (error) {
  
        }
      }

      // Update image details
      let url = req.file.path;
      let filename = req.file.filename;
      listing.image = { filename, url };

      await listing.save();
    }

    await Listing.findByIdAndUpdate(
      id,
      { ...req.body.listing },
      { runValidators: true }
    );

    req.flash("success", "Listing updated successfully!");
    res.redirect(`/listings/${id}`);
  } catch (error) {
    req.flash("error", "Something went wrong while updating the listing.");
    res.redirect("/listings");
  }
};

module.exports.destroyListing = async (req, res, next) => {
  try {
    const { id } = req.params;
    const listing = await Listing.findById(id);

    if (!listing) {
      req.flash("error", "Listing not found!");
      return res.redirect("/listings");
    }

    // Delete image from Cloudinary if it exists
    if (listing.image && listing.image.filename) {
      try {
        await cloudinary.uploader.destroy(listing.image.filename);
      } catch (error) {
       
      }
    }

    await Listing.findByIdAndDelete(id);

    req.flash("success", "Listing Deleted!");
    res.redirect("/listings");
  } catch (error) {
   
    req.flash("error", "Something went wrong while deleting the listing.");
    res.redirect("/listings");
  }
};