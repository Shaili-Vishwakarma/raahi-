const mongoose = require('mongoose');
const initData = require('./data.js');
const Listing = require('../models/listing.js');
const Schema = mongoose.Schema;

main().then(() => console.log('Connected to MongoDB'))
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/Airbnb');
}

const initDb = async () => {
    try {
        await Listing.deleteMany({});
        console.log('Cleared existing listings');
        initData.data = initData.data.map((obj) => ({...obj, owner:"6964e339ea2423cb9b5e4d02"}));  
        await Listing.insertMany(initData.data);
        console.log('Database initialized with sample data');
    } catch (err) {
        console.error('Error initializing database:', err);
    }
};

initDb();