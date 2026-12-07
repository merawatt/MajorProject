const mongoose = require("mongoose");
const dbdata = require("./data.js"); // Ensure data.js exports an object with a 'data' array
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/projectdb";

// Connect to MongoDB
async function main() {
    await mongoose.connect(MONGO_URL);
}

main()
    .then(() => {
        console.log("Connected to DB");
    })
    .catch((err) => {
        console.log(err);
    });

// Initialize the database with sample listings
const initialize = async () => {
    await Listing.deleteMany({}); // Deletes all existing listings
    const modifiedData = dbdata.data.map((obj) => ({ ...obj, owner: "67acd75c6a81b04fd1059fe3" })); 
    await Listing.insertMany(modifiedData); // Inserts modified data
};

initialize();

