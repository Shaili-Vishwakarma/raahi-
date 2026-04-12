// Run once to ensure 2dsphere index exists on listings collection
// Usage: node init/ensure-index.js
require('dotenv').config();
const mongoose = require('mongoose');
const Listing = require('../models/listing.js');

async function run() {
  await mongoose.connect(process.env.ATLASDB_URL);
  console.log('Connected to MongoDB');

  await Listing.collection.createIndex({ geometry: '2dsphere' });
  console.log('2dsphere index ensured on listings.geometry');

  await mongoose.disconnect();
  process.exit(0);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
