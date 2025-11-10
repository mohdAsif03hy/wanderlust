const Listing  = require("../models/listing");
const { listingSchema } = require("../schema.js");

// index route 
module.exports.index = async (req, res) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs", { allListings });
};

// new route 
module.exports.renderNewForm = (req, res) => {
  res.render("listings/new.ejs");
};

// show route 
module.exports.showListing = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id)
      .populate({path:"reviews",
        populate: {
        path:"author",
      },
    })
      .populate("owner");
    if (!listing) {
      req.flash("error", "Listing you requested for does not exist ");
      res.redirect("/listings");
    } else {
      // console.log(listing.owner.username);
      res.render("listings/show.ejs", { listing });
    }
  };

//   create Listing 
module.exports.createListing = async (req, res) => {
  let url = req.file.path;
  let filename = req.file.filename;
  
    let result = listingSchema.validate(req.body);
    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    newListing.image = {url, filename};
    await newListing.save();
    req.flash("success", "New Listing Created!");
    res.redirect("/listings");
  };

//   edite route 
module.exports.renderEditForm = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
      req.flash("error", "Listing you requested for does not exist ");
      res.redirect("/listings");
    } else {
     let originalImageUrl =  listing.image.url;
    originalImageUr =  originalImageUrl.replace("/upload","/upload/w_250");
      res.render("listings/edit.ejs", { listing,originalImageUr});
    }
  };

//   update lsiting 
module.exports.updateListing = async (req, res) => {
    if (!req.body.listing) {
      throw new ExpressError(404, "sent valid deta for listing !");
    }
    let { id } = req.params;
    let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });
    if(typeof req.file !== "undefined"){
    let url = req.file.path;
  let filename = req.file.filename;
  listing.image = {url, filename};
  await listing.save();
    }
    req.flash("success", " Listing Updated !");

    res.redirect(`/listings/${id}`);
  };

// delete / destroy listing 
module.exports.destroyListing = async (req, res) => {
    let { id } = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    req.flash("success", "Listing Deleted!");

    //    console.log("deleted ");
    res.redirect("/listings");
  };