const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const passportLocalMongoose = require('passport-local-mongoose').default;

const userSchema = new Schema({
    email: {
        type: String,
        required: true,
    },
    // Phase 1: savedListings for wishlist feature (Phase 4)
    savedListings: [
        {
            type: Schema.Types.ObjectId,
            ref: 'Listing'
        }
    ]
});

userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model('User', userSchema);
