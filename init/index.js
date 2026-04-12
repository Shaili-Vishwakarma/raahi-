// Usage: node init/index.js
// Seeds the database with diverse Raaही sample data
require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const initData = require('./data.js');
const Listing = require('../models/listing.js');
const User = require('../models/user.js');

async function main() {
  const dbUrl = process.env.ATLASDB_URL || 'mongodb://127.0.0.1:27017/raahi';
  await mongoose.connect(dbUrl);
  console.log('Connected to MongoDB');

  // Find or auto-create a seed owner
  let owner = await User.findOne({});
  if (!owner) {
    console.log('No users found — creating a demo user...');
    owner = new User({ username: 'demo', email: 'demo@raahi.com' });
    await User.register(owner, 'demo1234');
    console.log('Demo user created: username=demo, password=demo1234');
  }

  await Listing.deleteMany({});
  console.log('Cleared existing listings');

  const seeded = initData.data.map(obj => ({ ...obj, owner: owner._id }));
  await Listing.insertMany(seeded);
  console.log(`Seeded ${seeded.length} listings across 6 categories`);

  await mongoose.disconnect();
  process.exit(0);
}

main().catch(err => {
  console.error('Seed error:', err);
  process.exit(1);
});
