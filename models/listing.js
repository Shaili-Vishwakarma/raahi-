const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const Review = require('./review.js');
const mongoosePaginate = require('mongoose-paginate-v2');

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
        filename: { type: String },
        url: { type: String }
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

    // --- Phase 1: New fields ---
    category: {
        type: String,
        enum: ['stay', 'food', 'tourist', 'shopping', 'emergency', 'travel'],
        default: 'stay'
    },
    placeType: {
        type: String,   // e.g. "cafe", "homestay", "monument", "dhaba"
        default: ''
    },
    openingHours: {
        type: String,
        default: ''
    },
    priceRange: {
        type: String,
        enum: ['budget', 'mid-range', 'luxury', 'free'],
        default: 'mid-range'
    },
    amenities: {
        type: [String],  // e.g. ["WiFi", "Parking", "AC"]
        default: []
    },
    phone: {
        type: String,
        default: ''
    },
    website: {
        type: String,
        default: ''
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    averageRating: {
        type: Number,
        default: 0
    },
    // --- End new fields ---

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
    },
    views: {
        type: Number,
        default: 0
    }
}, { timestamps: true });

// 2dsphere index for geo queries (nearby places - Phase 5)
listingSchema.index({ geometry: '2dsphere' });
listingSchema.index({ title: 'text', description: 'text', location: 'text' });

listingSchema.plugin(mongoosePaginate);

// Auto-calculate averageRating when reviews change
listingSchema.methods.updateAverageRating = async function () {
    const Review = require('./review.js');
    if (this.review.length === 0) {
        this.averageRating = 0;
    } else {
        const reviews = await Review.find({ _id: { $in: this.review } });
        const total = reviews.reduce((sum, r) => sum + r.rating, 0);
        this.averageRating = Math.round((total / reviews.length) * 10) / 10;
    }
    await this.save();
};

// Delete all reviews when a listing is deleted
listingSchema.post("findOneAndDelete", async (listing) => {
    if (listing) {
        await Review.deleteMany({ _id: { $in: listing.review } });
    }
});

const Listing = mongoose.model('Listing', listingSchema);
module.exports = Listing;
