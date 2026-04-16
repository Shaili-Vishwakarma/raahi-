// Seeds experiences and travel story posts
// Usage: node init/seed-experiences-posts.js
require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const Experience = require('../models/experience.js');
const Post = require('../models/post.js');
const User = require('../models/user.js');

const dbUrl = process.env.ATLASDB_URL || 'mongodb://127.0.0.1:27017/raahi';

// ── Experience seed data ──────────────────────────────────────────────────
const experiencesData = [
  {
    title: "Dharavi Slum & Street Food Walk",
    description: "Explore Asia's largest slum with a local guide. Discover the thriving small industries, taste authentic street food, and understand the real story behind Dharavi — far from what movies show. Walk through leather workshops, pottery colonies, and recycling units. End with a street food feast.",
    price: 1200,
    duration: "3 hours",
    meetingPoint: "Dharavi Bus Stop, Gate 1, Sion",
    includes: ["Local Guide", "Street Food Tasting", "Water Bottle"],
    maxGuests: 8,
    language: ["English", "Hindi", "Marathi"],
    location: "Dharavi, Mumbai",
    country: "India",
    guidePhone: "+91 98765 10001",
    isVerified: true,
    averageRating: 4.9,
    geometry: { type: "Point", coordinates: [72.8554, 19.0422] },
    image: { url: "https://images.unsplash.com/photo-1567168544813-cc03465b4fa8?w=800", filename: "dharavi_tour" }
  },
  {
    title: "Mumbai Morning Markets: Flowers, Fish & More",
    description: "Start your day at 5am with Mumbai's most vibrant wholesale markets. Visit the Dadar flower market bursting with marigolds and roses, then head to the iconic Crawford fish market. Experience the city before tourists wake up — the real Mumbai in action.",
    price: 900,
    duration: "4 hours",
    meetingPoint: "Dadar Station East Exit",
    includes: ["Guide", "Breakfast", "Market Entry"],
    maxGuests: 10,
    language: ["English", "Hindi"],
    location: "Dadar, Mumbai",
    country: "India",
    guidePhone: "+91 98765 10002",
    isVerified: true,
    averageRating: 4.8,
    geometry: { type: "Point", coordinates: [72.8411, 19.0178] },
    image: { url: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800", filename: "mumbai_markets" }
  },
  {
    title: "Explore Iconic Sights of Mumbai in 4 Hours",
    description: "A curated walking and driving tour of Mumbai's most iconic landmarks. Gateway of India, Colaba Causeway, Marine Drive, Chhatrapati Shivaji Terminus, and the Dhobi Ghat. Perfect for first-time visitors who want to see the best of Mumbai efficiently.",
    price: 1500,
    duration: "4 hours",
    meetingPoint: "Gateway of India, Apollo Bunder",
    includes: ["Guide", "Transport", "Entry Fees", "Water"],
    maxGuests: 12,
    language: ["English", "Hindi", "Gujarati"],
    location: "Colaba, Mumbai",
    country: "India",
    guidePhone: "+91 98765 10003",
    isVerified: true,
    averageRating: 4.7,
    geometry: { type: "Point", coordinates: [72.8347, 18.9220] },
    image: { url: "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=800", filename: "mumbai_iconic" }
  },
  {
    title: "Ancient Elephanta Caves — All Inclusive",
    description: "Take a ferry to the UNESCO World Heritage Elephanta Caves. Your guide will bring to life the 1,500-year-old rock-cut temples dedicated to Lord Shiva. Includes ferry tickets, cave entry, and a local lunch on the island. A truly unforgettable experience.",
    price: 2200,
    duration: "6 hours",
    meetingPoint: "Gateway of India Ferry Terminal",
    includes: ["Ferry Tickets", "Cave Entry", "Guide", "Lunch"],
    maxGuests: 15,
    language: ["English", "Hindi"],
    location: "Elephanta Island, Mumbai",
    country: "India",
    guidePhone: "+91 98765 10004",
    isVerified: true,
    averageRating: 4.8,
    geometry: { type: "Point", coordinates: [72.9315, 18.9633] },
    image: { url: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800", filename: "elephanta_caves" }
  },
  {
    title: "Dharavi's Hidden Gems Tour",
    description: "Go beyond the surface of Dharavi with this deep-dive tour. Meet local entrepreneurs, visit a community school, see the famous Kumbharwada pottery village, and understand how 1 million people live and thrive in 2.1 sq km. A humbling and inspiring experience.",
    price: 1400,
    duration: "3.5 hours",
    meetingPoint: "Mahim Station, Exit 2",
    includes: ["Expert Local Guide", "Snacks", "Pottery Demo"],
    maxGuests: 6,
    language: ["English", "Hindi"],
    location: "Dharavi, Mumbai",
    country: "India",
    guidePhone: "+91 98765 10005",
    isVerified: false,
    averageRating: 4.9,
    geometry: { type: "Point", coordinates: [72.8530, 19.0400] },
    image: { url: "https://images.unsplash.com/photo-1567168544813-cc03465b4fa8?w=800", filename: "dharavi_hidden" }
  },
  {
    title: "Old Delhi Heritage Walk & Food Trail",
    description: "Wander through the narrow lanes of Chandni Chowk with a historian guide. Visit Jama Masjid, Khari Baoli spice market, and the famous Paranthe Wali Gali. Taste 10+ street foods including jalebi, chaat, and kulfi. A sensory overload in the best way.",
    price: 1100,
    duration: "4 hours",
    meetingPoint: "Chandni Chowk Metro Station, Exit 5",
    includes: ["Guide", "10+ Food Tastings", "Rickshaw Ride"],
    maxGuests: 10,
    language: ["English", "Hindi", "Urdu"],
    location: "Chandni Chowk, Delhi",
    country: "India",
    guidePhone: "+91 98765 10006",
    isVerified: true,
    averageRating: 4.8,
    geometry: { type: "Point", coordinates: [77.2310, 28.6562] },
    image: { url: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800", filename: "old_delhi_walk" }
  },
  {
    title: "Jaipur Pink City Cycling Tour",
    description: "Explore the Pink City on two wheels! Cycle through the old city, past Hawa Mahal, through local bazaars, and into hidden havelis. Your guide shares stories of Rajput history and local life. Includes a chai break at a rooftop café with views of the city.",
    price: 800,
    duration: "3 hours",
    meetingPoint: "Hawa Mahal, Main Entrance",
    includes: ["Bicycle", "Helmet", "Guide", "Chai Break"],
    maxGuests: 8,
    language: ["English", "Hindi", "Rajasthani"],
    location: "Jaipur",
    country: "India",
    guidePhone: "+91 98765 10007",
    isVerified: true,
    averageRating: 4.7,
    geometry: { type: "Point", coordinates: [75.8267, 26.9239] },
    image: { url: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800", filename: "jaipur_cycling" }
  },
  {
    title: "Varanasi Sunrise Boat & Ghat Walk",
    description: "Experience the most spiritual morning of your life. Board a wooden boat at dawn and watch the Ganga Aarti, witness pilgrims bathing, and see the ghats come alive. Then walk through the ancient lanes of Varanasi with a local guide who knows every temple and story.",
    price: 1300,
    duration: "4 hours",
    meetingPoint: "Dashashwamedh Ghat, Varanasi",
    includes: ["Boat Ride", "Guide", "Breakfast", "Flower Offering"],
    maxGuests: 8,
    language: ["English", "Hindi"],
    location: "Varanasi",
    country: "India",
    guidePhone: "+91 98765 10008",
    isVerified: true,
    averageRating: 4.9,
    geometry: { type: "Point", coordinates: [83.0095, 25.3176] },
    image: { url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800", filename: "varanasi_sunrise" }
  },
  {
    title: "Manali Snow Trek & Bonfire Night",
    description: "Trek through snow-covered Himalayan trails with an experienced mountain guide. Visit Solang Valley, trek to a frozen waterfall, and end the day with a bonfire, hot maggi, and stargazing at 2,500m altitude. Perfect for adventure seekers.",
    price: 2500,
    duration: "Full day",
    meetingPoint: "Manali Bus Stand",
    includes: ["Guide", "Trek Equipment", "Lunch", "Bonfire", "Maggi"],
    maxGuests: 10,
    language: ["English", "Hindi", "Himachali"],
    location: "Manali",
    country: "India",
    guidePhone: "+91 98765 10009",
    isVerified: true,
    averageRating: 4.8,
    geometry: { type: "Point", coordinates: [77.1892, 32.2396] },
    image: { url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800", filename: "manali_trek" }
  },
  {
    title: "Goa Spice Farm & Cooking Class",
    description: "Visit a working spice plantation in the Goan countryside. Learn about cardamom, pepper, vanilla, and nutmeg. Then cook a traditional Goan meal — fish curry, prawn balchão, and bebinca dessert — with a local family. Eat what you cook!",
    price: 1800,
    duration: "5 hours",
    meetingPoint: "Panjim Bus Stand, Goa",
    includes: ["Transport", "Spice Farm Tour", "Cooking Class", "Lunch"],
    maxGuests: 8,
    language: ["English", "Konkani", "Hindi"],
    location: "Ponda, Goa",
    country: "India",
    guidePhone: "+91 98765 10010",
    isVerified: true,
    averageRating: 4.9,
    geometry: { type: "Point", coordinates: [73.9862, 15.4009] },
    image: { url: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800", filename: "goa_spice" }
  }
];

// ── Travel Stories seed data ──────────────────────────────────────────────
const postsData = [
  {
    username: 'arjun',
    caption: "Finally made it to Pangong Lake in Ladakh! The drive from Leh took 5 hours but every minute was worth it. The lake changes colour from blue to green to red throughout the day. Camped here overnight and the stars were unreal. If you haven't been to Ladakh, put it on your list NOW. 🏔️❄️",
    location: "Pangong Lake, Ladakh",
    images: [
      { url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800", filename: "pangong1" },
      { url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800", filename: "pangong2" }
    ]
  },
  {
    username: 'shruti',
    caption: "Spent 3 days in Jaipur and I'm completely in love with the Pink City! Hawa Mahal at sunrise, Amber Fort at golden hour, and the most amazing dal baati churma I've ever had. The city is so photogenic — every corner is a postcard. Already planning my next trip back! 🌸🏰",
    location: "Jaipur, Rajasthan",
    images: [
      { url: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800", filename: "jaipur1" },
      { url: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800", filename: "jaipur2" }
    ]
  },
  {
    username: 'shubham',
    caption: "Goa in monsoon is a completely different experience! No tourists, lush green everywhere, and the beaches are wild and dramatic. Stayed at a tiny shack in Palolem and ate fresh catch every day. The locals are so much more relaxed when the tourist season is over. Highly recommend off-season Goa! 🌊🌿",
    location: "Palolem Beach, South Goa",
    images: [
      { url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", filename: "goa_monsoon" }
    ]
  },
  {
    username: 'anjali',
    caption: "Varanasi at dawn is something that changes you. Woke up at 4am, took a boat on the Ganges, and watched the city wake up. The Ganga Aarti, the smoke from the ghats, the chanting — it's overwhelming and peaceful at the same time. I cried and I don't know why. Some places just do that to you. 🙏🕯️",
    location: "Dashashwamedh Ghat, Varanasi",
    images: [
      { url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800", filename: "varanasi1" },
      { url: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800", filename: "varanasi2" }
    ]
  },
  {
    username: 'kelly',
    caption: "Hampi blew my mind. I had no idea India had ruins like this. Spent 2 days cycling through the boulder landscape, climbing rocks, and exploring 500-year-old temples. The Virupaksha Temple at sunset is absolutely magical. Stayed in a tiny guesthouse by the river for ₹400/night. Budget travel at its finest! 🏛️🚲",
    location: "Hampi, Karnataka",
    images: [
      { url: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800", filename: "hampi1" }
    ]
  },
  {
    username: 'alex',
    caption: "The Taj Mahal at sunrise — no words. Got there at 6am before the crowds and had almost 30 minutes with barely anyone around. The marble glows pink in the early light. My guide told me it took 22 years and 20,000 workers to build. Standing in front of it, you believe every word. 🕌✨",
    location: "Taj Mahal, Agra",
    images: [
      { url: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800", filename: "taj1" },
      { url: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800", filename: "taj2" }
    ]
  },
  {
    username: 'shivani',
    caption: "Munnar tea gardens are the most peaceful place I've ever been. Woke up to mist rolling over the hills, had chai made from freshly picked leaves, and went on a 3-hour trek through the plantations. The treehouse I stayed in had no WiFi and it was the best decision of my life. 🍃☕",
    location: "Munnar, Kerala",
    images: [
      { url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800", filename: "munnar1" },
      { url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800", filename: "munnar2" }
    ]
  },
  {
    username: 'jenny',
    caption: "Backpacking through Rajasthan solo as a woman — best decision ever. People are incredibly warm and welcoming. Jodhpur's blue city, Jaisalmer's golden fort, Pushkar's holy lake. Each city is completely different. Ate the most incredible street food and paid almost nothing. India is endlessly surprising. 🐪🌅",
    location: "Rajasthan, India",
    images: [
      { url: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800", filename: "rajasthan1" }
    ]
  },
  {
    username: 'michel',
    caption: "Kerala backwaters on a houseboat for 2 days. Woke up to the sound of water, watched fishermen cast their nets at dawn, ate fresh fish curry for every meal. The pace of life here is so different — slow, gentle, beautiful. If you're stressed, come to Alleppey. It will fix you. 🛶🌴",
    location: "Alleppey, Kerala",
    images: [
      { url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", filename: "alleppey1" },
      { url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800", filename: "alleppey2" }
    ]
  },
  {
    username: 'robert',
    caption: "Spiti Valley in October — cold, remote, and absolutely breathtaking. The road from Manali is terrifying and incredible. Key Monastery perched on a cliff, Chandratal Lake glowing turquoise, and the night sky with zero light pollution. This is what the world looked like before humans. 🏔️🌌",
    location: "Spiti Valley, Himachal Pradesh",
    images: [
      { url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800", filename: "spiti1" }
    ]
  },
  {
    username: 'olivia',
    caption: "Pondicherry is like stepping into France without leaving India. The French Quarter with its yellow walls and bougainvillea, the promenade at sunset, the best croissants I've had outside Paris. Then 5 minutes away — pure Tamil culture, temples, and filter coffee. The contrast is magical. 🥐🌺",
    location: "Pondicherry",
    images: [
      { url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800", filename: "pondy1" }
    ]
  },
  {
    username: 'sofia',
    caption: "Amritsar's Golden Temple at night is one of the most beautiful things I've ever seen. The gold reflects on the water, thousands of pilgrims are praying, and the langar (free kitchen) feeds 100,000 people every single day. No matter your religion, this place will move you. 🙏✨",
    location: "Golden Temple, Amritsar",
    images: [
      { url: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800", filename: "golden_temple1" },
      { url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800", filename: "golden_temple2" }
    ]
  }
];

async function seed() {
  await mongoose.connect(dbUrl);
  console.log('Connected to MongoDB');

  // Get users
  const users = {};
  const userDocs = await User.find({});
  userDocs.forEach(u => { users[u.username.toLowerCase()] = u; });

  // Get first user as fallback guide
  const defaultUser = userDocs[0];
  if (!defaultUser) { console.log('No users found. Run node init/index.js first.'); process.exit(1); }

  // ── Seed Experiences ──
  await Experience.deleteMany({});
  console.log('Cleared experiences');

  for (const expData of experiencesData) {
    // Assign guide — rotate through available users
    const guideNames = ['arjun', 'shubham', 'shruti', 'anjali', 'alex', 'kelly', 'jenny', 'michel', 'robert', 'sofia'];
    const guideName = guideNames[experiencesData.indexOf(expData) % guideNames.length];
    const guide = users[guideName] || defaultUser;

    const exp = new Experience({
      ...expData,
      guide: guide._id
    });
    await exp.save();
    console.log('✓ Experience:', exp.title);
  }

  // ── Seed Posts ──
  await Post.deleteMany({});
  console.log('Cleared posts');

  for (const postData of postsData) {
    const author = users[postData.username.toLowerCase()] || defaultUser;
    const post = new Post({
      caption: postData.caption,
      location: postData.location,
      images: postData.images,
      author: author._id,
      likes: [],
      comments: []
    });
    await post.save();
    console.log('✓ Post by @' + author.username + ':', postData.location);
  }

  console.log('\n✅ Seeded', experiencesData.length, 'experiences and', postsData.length, 'travel stories!');
  await mongoose.disconnect();
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
