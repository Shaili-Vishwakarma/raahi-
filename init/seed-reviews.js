// Usage: node init/seed-reviews.js
// Adds 4-5 reviews per listing from a pool of realistic users
require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const Listing = require('../models/listing.js');
const Review = require('../models/review.js');
const User = require('../models/user.js');

const dbUrl = process.env.ATLASDB_URL || 'mongodb://127.0.0.1:27017/raahi';

// Reviewer pool
const reviewers = [
  { username: 'arjun',   email: 'arjun@raahi.com',   password: 'pass1234' },
  { username: 'shubham', email: 'shubham@raahi.com',  password: 'pass1234' },
  { username: 'shruti',  email: 'shruti@raahi.com',   password: 'pass1234' },
  { username: 'shivani', email: 'shivani@raahi.com',  password: 'pass1234' },
  { username: 'anjali',  email: 'anjali@raahi.com',   password: 'pass1234' },
  { username: 'alex',    email: 'alex@raahi.com',     password: 'pass1234' },
  { username: 'kelly',   email: 'kelly@raahi.com',    password: 'pass1234' },
  { username: 'jenny',   email: 'jenny@raahi.com',    password: 'pass1234' },
  { username: 'michel',  email: 'michel@raahi.com',   password: 'pass1234' },
  { username: 'robert',  email: 'robert@raahi.com',   password: 'pass1234' },
  { username: 'john',    email: 'john@raahi.com',     password: 'pass1234' },
  { username: 'david',   email: 'david@raahi.com',    password: 'pass1234' },
  { username: 'sandra',  email: 'sandra@raahi.com',   password: 'pass1234' },
  { username: 'olivia',  email: 'olivia@raahi.com',   password: 'pass1234' },
  { username: 'sofia',   email: 'sofia@raahi.com',    password: 'pass1234' },
];

// Review comment pool by category
const comments = {
  stay: [
    "Absolutely loved staying here! The host was super welcoming and the place was spotless.",
    "Great location, very comfortable beds. Would definitely come back!",
    "Cozy and peaceful. Perfect for a weekend getaway. Highly recommend.",
    "The views were breathtaking. Host was responsive and helpful throughout.",
    "Clean, well-equipped, and exactly as described. Had a wonderful time.",
    "Felt like home away from home. The breakfast was delicious!",
    "Amazing experience. The property exceeded our expectations.",
    "Perfect stay! Great amenities and a very friendly host.",
  ],
  food: [
    "The food was absolutely delicious! Authentic flavours and generous portions.",
    "Best meal I've had in a long time. The staff was very friendly.",
    "Loved the ambiance and the menu. Will definitely visit again!",
    "Fresh ingredients, great taste. A hidden gem in the city.",
    "Excellent service and the food was outstanding. Highly recommended!",
    "The dal makhani here is legendary. Worth every rupee.",
    "Cozy café with amazing coffee and snacks. Perfect for a lazy afternoon.",
    "Great value for money. The thali was filling and flavourful.",
  ],
  tourist: [
    "A must-visit! The history and architecture left me speechless.",
    "Stunning views and well-maintained premises. Loved every moment.",
    "Incredible experience. The guide was knowledgeable and friendly.",
    "One of the most beautiful places I've ever visited. Truly magical.",
    "Worth the trip! The sunrise view from here is unforgettable.",
    "Peaceful and serene. A perfect escape from the city chaos.",
    "The photography opportunities here are endless. Absolutely gorgeous.",
    "Rich in culture and history. A truly enriching experience.",
  ],
  shopping: [
    "Great variety of products at reasonable prices. Loved bargaining here!",
    "Found some unique handicrafts that I couldn't find anywhere else.",
    "Vibrant market with lots of local flavour. A shopaholic's paradise.",
    "Good quality products and friendly vendors. Will come back for more.",
    "Amazing collection of traditional items. Perfect for souvenirs.",
  ],
  emergency: [
    "Staff was very professional and helpful during our emergency.",
    "Quick response and excellent care. Felt safe and well-attended.",
    "Clean facilities and knowledgeable staff. Highly reliable.",
    "Efficient service. They handled everything promptly and professionally.",
    "Very well-equipped. The staff was compassionate and thorough.",
  ],
  travel: [
    "Well-connected and easy to navigate. Made our journey smooth.",
    "Clean facilities and helpful staff. Good connectivity to the city.",
    "Efficient and well-organised. Exactly what you need for travel.",
    "Great infrastructure. The signage was clear and staff was helpful.",
    "Convenient location and good amenities for travellers.",
  ],
};

function getRandom(arr, n) {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, n);
}

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

async function seedReviews() {
  await mongoose.connect(dbUrl);
  console.log('Connected to MongoDB');

  // Create reviewer users if they don't exist
  const userDocs = [];
  for (const r of reviewers) {
    let user = await User.findOne({ username: r.username });
    if (!user) {
      user = new User({ username: r.username, email: r.email });
      await User.register(user, r.password);
      console.log(`Created user: ${r.username}`);
    }
    userDocs.push(user);
  }

  const listings = await Listing.find({});
  console.log(`Adding reviews to ${listings.length} listings...`);

  for (const listing of listings) {
    // Remove existing seeded reviews to avoid duplicates
    if (listing.review.length > 0) {
      await Review.deleteMany({ _id: { $in: listing.review }, author: { $in: userDocs.map(u => u._id) } });
      listing.review = [];
    }

    const cat = listing.category || 'stay';
    const pool = comments[cat] || comments.stay;
    const count = getRandomInt(4, 5);
    const selectedUsers = getRandom(userDocs, count);
    const selectedComments = getRandom(pool, count);

    const reviewIds = [];
    let totalRating = 0;

    for (let i = 0; i < count; i++) {
      const rating = getRandomInt(3, 5);
      totalRating += rating;

      const review = new Review({
        comment: selectedComments[i],
        rating,
        author: selectedUsers[i]._id,
        listing: listing._id,
        createdAt: new Date(Date.now() - getRandomInt(1, 90) * 24 * 60 * 60 * 1000)
      });
      await review.save();
      reviewIds.push(review._id);
    }

    listing.review = reviewIds;
    listing.averageRating = Math.round((totalRating / count) * 10) / 10;
    await listing.save();

    console.log(`✓ ${listing.title} — ${count} reviews, avg: ${listing.averageRating}`);
  }

  console.log('\n✅ All reviews seeded successfully!');
  await mongoose.disconnect();
  process.exit(0);
}

seedReviews().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
