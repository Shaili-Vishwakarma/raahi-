const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const mongoosePaginate = require('mongoose-paginate-v2');

const experienceSchema = new Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    image: { filename: String, url: String },
    price: { type: Number, required: true, default: 0 },
    duration: { type: String, default: '' },       // e.g. "3 hours", "Full day"
    meetingPoint: { type: String, default: '' },
    includes: { type: [String], default: [] },     // e.g. ["Guide", "Lunch", "Transport"]
    maxGuests: { type: Number, default: 10 },
    language: { type: [String], default: ['English', 'Hindi'] },
    location: { type: String, required: true },
    country: { type: String, required: true },
    geometry: {
        type: { type: String, enum: ['Point'], default: 'Point' },
        coordinates: { type: [Number], default: [0, 0] }
    },
    guide: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    guidePhone: { type: String, default: '' },   // for call button
    averageRating: { type: Number, default: 0 },
    reviews: [{ type: Schema.Types.ObjectId, ref: 'Review' }],
    isVerified: { type: Boolean, default: false },
    views: { type: Number, default: 0 }
}, { timestamps: true });

experienceSchema.index({ geometry: '2dsphere' });
experienceSchema.plugin(mongoosePaginate);

module.exports = mongoose.model('Experience', experienceSchema);
