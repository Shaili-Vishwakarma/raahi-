const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const Review = require('./review.js');

const listingSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true 
    },
    image: {
        filename: {
            type: String,
        },
        url: {
            type: String,
        }
    },
    price: {
        type: Number,
        default: 0,
        required: true
    },
    location: {
        type: String,
        required: true 
    },
    country: {
        type: String,
        required: true 
    },
    geometry: {
        type: {
            type: String,
            enum: ['Point'],
            default: 'Point'
        },
        coordinates: {
            type: [Number],
            default: [0, 0]
        }
    },
    review: [
        {
            type: Schema.Types.ObjectId,
            ref: "Review"
        }
    ],
    owner: {
        type: Schema.Types.ObjectId,
        ref: "User"
    }
});

// Mongoose middleware to delete all reviews when a listing is deleted
listingSchema.post("findOneAndDelete", async(listing) => {
  if(listing) {
    await Review.deleteMany({ _id: {$in: listing.review}});
  }
});

const Listing = mongoose.model('Listing', listingSchema);
module.exports = Listing;