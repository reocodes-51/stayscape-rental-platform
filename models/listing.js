const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const listingSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    description : String ,
    image: {
    filename: String,
    url: {
        type: String,
        default: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK4M2GeVZ2S8CRnbSuSZEE4RA7rhGMwtc0y6U5Hx2F2g&s",
        set: (v) =>
            v === ""
                ? "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK4M2GeVZ2S8CRnbSuSZEE4RA7rhGMwtc0y6U5Hx2F2g&s"
                : v,
    },
},
    location: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    country : String ,
});

const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;