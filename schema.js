const Joi = require('joi');

module.exports.listingSchema = Joi.object({
    listing: Joi.object({
        title: Joi.string().required(),
        description: Joi.string().required(),
        price: Joi.number().required().min(0),
        location: Joi.string().required(),
        country: Joi.string().required(),
        image: Joi.object({
            url: Joi.string().allow("", null)
        }),
        // Phase 1 new fields
        category: Joi.string()
            .valid('stay', 'food', 'tourist', 'shopping', 'emergency', 'travel')
            .default('stay'),
        placeType: Joi.string().allow("", null),
        openingHours: Joi.string().allow("", null),
        priceRange: Joi.string()
            .valid('budget', 'mid-range', 'luxury', 'free')
            .default('mid-range'),
        amenities: Joi.array().items(Joi.string()).optional(),
        phone: Joi.string().allow("", null),
        website: Joi.string().allow("", null),
        review: Joi.array().items(Joi.string()).optional()
    }).required()
});

module.exports.reviewSchema = Joi.object({
    review: Joi.object({
        rating: Joi.number().required().min(1).max(5),
        comment: Joi.string().required(),
    }).required()
}).required();
