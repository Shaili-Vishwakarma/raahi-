module.exports.data = [

  // ── STAY ──────────────────────────────────────────────────────────────
  {
    title: "Cozy Himalayan Homestay",
    description: "Wake up to stunning mountain views in this warm family-run homestay in Manali. Enjoy home-cooked Himachali meals and guided treks.",
    image: { url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800", filename: "manali_homestay" },
    price: 1800, location: "Manali", country: "India",
    category: "stay", placeType: "homestay", priceRange: "budget",
    openingHours: "24/7", amenities: ["WiFi", "Breakfast", "Parking"],
    phone: "+91 98765 11001", isVerified: true, averageRating: 4.7,
    geometry: { type: "Point", coordinates: [77.1892, 32.2396] }
  },
  {
    title: "Heritage Haveli in Jaipur",
    description: "Stay in a 200-year-old restored haveli in the heart of the Pink City. Rooftop dining, traditional decor, and royal hospitality.",
    image: { url: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800", filename: "jaipur_haveli" },
    price: 4500, location: "Jaipur", country: "India",
    category: "stay", placeType: "heritage hotel", priceRange: "luxury",
    openingHours: "24/7", amenities: ["WiFi", "AC", "Pool", "Breakfast"],
    phone: "+91 98765 11002", isVerified: true, averageRating: 4.9,
    geometry: { type: "Point", coordinates: [75.7873, 26.9124] }
  },
  {
    title: "Beachside Shack in Goa",
    description: "Fall asleep to the sound of waves in this charming beach shack in North Goa. Steps away from Anjuna Beach.",
    image: { url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", filename: "goa_shack" },
    price: 2200, location: "Anjuna, Goa", country: "India",
    category: "stay", placeType: "beach shack", priceRange: "mid-range",
    openingHours: "24/7", amenities: ["AC", "Parking", "Pet-friendly"],
    phone: "+91 98765 11003", isVerified: true, averageRating: 4.5,
    geometry: { type: "Point", coordinates: [73.7408, 15.5736] }
  },
  {
    title: "Treehouse Retreat in Munnar",
    description: "A magical treehouse nestled in Kerala's tea gardens. Perfect for couples seeking a romantic escape.",
    image: { url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800", filename: "munnar_treehouse" },
    price: 3200, location: "Munnar", country: "India",
    category: "stay", placeType: "treehouse", priceRange: "mid-range",
    openingHours: "24/7", amenities: ["Breakfast", "WiFi"],
    phone: "+91 98765 11004", isVerified: false, averageRating: 4.6,
    geometry: { type: "Point", coordinates: [77.0595, 10.0889] }
  },
  {
    title: "Budget Hostel in Varanasi",
    description: "Clean, social hostel near the Ghats. Meet fellow travellers, join sunrise boat rides, and explore the spiritual heart of India.",
    image: { url: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800", filename: "varanasi_hostel" },
    price: 600, location: "Varanasi", country: "India",
    category: "stay", placeType: "hostel", priceRange: "budget",
    openingHours: "24/7", amenities: ["WiFi", "Kitchen"],
    phone: "+91 98765 11005", isVerified: true, averageRating: 4.2,
    geometry: { type: "Point", coordinates: [83.0095, 25.3176] }
  },
  {
    title: "Luxury Resort in Udaipur",
    description: "Five-star resort overlooking Lake Pichola. Infinity pool, spa, and world-class dining in the City of Lakes.",
    image: { url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800", filename: "udaipur_resort" },
    price: 12000, location: "Udaipur", country: "India",
    category: "stay", placeType: "resort", priceRange: "luxury",
    openingHours: "24/7", amenities: ["WiFi", "AC", "Pool", "Breakfast", "Parking", "TV"],
    phone: "+91 98765 11006", isVerified: true, averageRating: 4.9,
    geometry: { type: "Point", coordinates: [73.6833, 24.5854] }
  },

  // ── FOOD ──────────────────────────────────────────────────────────────
  {
    title: "Karim's - Mughlai Cuisine",
    description: "Legendary Old Delhi restaurant serving authentic Mughlai food since 1913. Must-try: Mutton Korma and Seekh Kebabs.",
    image: { url: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800", filename: "karims_delhi" },
    price: 400, location: "Chandni Chowk, Delhi", country: "India",
    category: "food", placeType: "restaurant", priceRange: "budget",
    openingHours: "9am - 11pm", amenities: [],
    phone: "+91 11 2326 4981", isVerified: true, averageRating: 4.8,
    geometry: { type: "Point", coordinates: [77.2310, 28.6562] }
  },
  {
    title: "Café Mondegar, Mumbai",
    description: "Iconic Colaba café with vintage jukebox, cold beer, and great food. A Mumbai institution since 1932.",
    image: { url: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800", filename: "mondegar_mumbai" },
    price: 600, location: "Colaba, Mumbai", country: "India",
    category: "food", placeType: "cafe", priceRange: "mid-range",
    openingHours: "8am - 11:30pm", amenities: ["WiFi"],
    phone: "+91 22 2202 0591", isVerified: true, averageRating: 4.5,
    geometry: { type: "Point", coordinates: [72.8328, 18.9220] }
  },
  {
    title: "Dhaba by the Highway - Amritsar",
    description: "Authentic Punjabi dhaba on the GT Road. Famous for dal makhani, butter chicken, and fresh tandoori roti.",
    image: { url: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=800", filename: "amritsar_dhaba" },
    price: 250, location: "Amritsar", country: "India",
    category: "food", placeType: "dhaba", priceRange: "budget",
    openingHours: "7am - 10pm", amenities: ["Parking"],
    phone: "+91 98765 22001", isVerified: false, averageRating: 4.6,
    geometry: { type: "Point", coordinates: [74.8723, 31.6340] }
  },
  {
    title: "Koshy's Bakery & Restaurant",
    description: "Bengaluru's oldest café, open since 1940. Colonial charm, great filter coffee, and all-day breakfast.",
    image: { url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800", filename: "koshys_bangalore" },
    price: 350, location: "Bengaluru", country: "India",
    category: "food", placeType: "bakery cafe", priceRange: "budget",
    openingHours: "9am - 11pm", amenities: ["WiFi"],
    phone: "+91 80 2221 3793", isVerified: true, averageRating: 4.4,
    geometry: { type: "Point", coordinates: [77.5946, 12.9716] }
  },
  {
    title: "Bukhara - ITC Maurya, Delhi",
    description: "One of Asia's finest restaurants. Legendary dal bukhara slow-cooked for 18 hours. Visited by world leaders.",
    image: { url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800", filename: "bukhara_delhi" },
    price: 3500, location: "Chanakyapuri, Delhi", country: "India",
    category: "food", placeType: "fine dining", priceRange: "luxury",
    openingHours: "12:30pm - 2:45pm, 7pm - 11:45pm", amenities: ["AC", "Parking"],
    phone: "+91 11 2611 2233", isVerified: true, averageRating: 4.9,
    geometry: { type: "Point", coordinates: [77.1855, 28.5975] }
  },
  {
    title: "Goa Beach Shack - Thalassa",
    description: "Greek-inspired beach restaurant in Vagator. Stunning sunset views, fresh seafood, and Mediterranean cuisine.",
    image: { url: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800", filename: "thalassa_goa" },
    price: 1200, location: "Vagator, Goa", country: "India",
    category: "food", placeType: "beach restaurant", priceRange: "mid-range",
    openingHours: "5pm - 12am", amenities: [],
    phone: "+91 98765 22002", isVerified: true, averageRating: 4.7,
    geometry: { type: "Point", coordinates: [73.7440, 15.5993] }
  },

  // ── TOURIST SPOTS ─────────────────────────────────────────────────────
  {
    title: "Taj Mahal, Agra",
    description: "One of the Seven Wonders of the World. A UNESCO World Heritage Site and symbol of eternal love. Best visited at sunrise.",
    image: { url: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800", filename: "taj_mahal" },
    price: 1100, location: "Agra", country: "India",
    category: "tourist", placeType: "monument", priceRange: "mid-range",
    openingHours: "Sunrise to Sunset (Closed Fri)", amenities: ["Parking"],
    phone: "+91 562 222 7261", isVerified: true, averageRating: 4.9,
    geometry: { type: "Point", coordinates: [78.0421, 27.1751] }
  },
  {
    title: "Hampi Ruins, Karnataka",
    description: "Ancient ruins of the Vijayanagara Empire spread across a surreal boulder landscape. A UNESCO World Heritage Site.",
    image: { url: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800", filename: "hampi" },
    price: 40, location: "Hampi, Karnataka", country: "India",
    category: "tourist", placeType: "ruins", priceRange: "free",
    openingHours: "6am - 6pm", amenities: ["Parking"],
    phone: "", isVerified: true, averageRating: 4.8,
    geometry: { type: "Point", coordinates: [76.4600, 15.3350] }
  },
  {
    title: "Valley of Flowers, Uttarakhand",
    description: "A UNESCO World Heritage Site with a stunning alpine meadow of endemic flowers. Best visited July-September.",
    image: { url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800", filename: "valley_flowers" },
    price: 150, location: "Chamoli, Uttarakhand", country: "India",
    category: "tourist", placeType: "national park", priceRange: "budget",
    openingHours: "Jun - Oct, 7am - 5pm", amenities: [],
    phone: "", isVerified: true, averageRating: 4.9,
    geometry: { type: "Point", coordinates: [79.6050, 30.7280] }
  },
  {
    title: "Meenakshi Amman Temple",
    description: "A masterpiece of Dravidian architecture with 14 towering gopurams. One of India's most visited temples.",
    image: { url: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800", filename: "meenakshi_temple" },
    price: 0, location: "Madurai, Tamil Nadu", country: "India",
    category: "tourist", placeType: "temple", priceRange: "free",
    openingHours: "5am - 12:30pm, 4pm - 10pm", amenities: [],
    phone: "+91 452 234 4360", isVerified: true, averageRating: 4.8,
    geometry: { type: "Point", coordinates: [78.1198, 9.9195] }
  },
  {
    title: "Pangong Lake, Ladakh",
    description: "The iconic blue lake at 4,350m altitude. Famous from the movie 3 Idiots. Stunning views of the Himalayas.",
    image: { url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800", filename: "pangong_lake" },
    price: 0, location: "Leh, Ladakh", country: "India",
    category: "tourist", placeType: "lake", priceRange: "free",
    openingHours: "Open all day", amenities: [],
    phone: "", isVerified: true, averageRating: 4.9,
    geometry: { type: "Point", coordinates: [78.6842, 33.7599] }
  },
  {
    title: "Hawa Mahal, Jaipur",
    description: "The Palace of Winds — a stunning five-storey pink sandstone facade with 953 small windows. Iconic Jaipur landmark.",
    image: { url: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800", filename: "hawa_mahal" },
    price: 50, location: "Jaipur", country: "India",
    category: "tourist", placeType: "palace", priceRange: "budget",
    openingHours: "9am - 5pm", amenities: ["Parking"],
    phone: "+91 141 261 8862", isVerified: true, averageRating: 4.6,
    geometry: { type: "Point", coordinates: [75.8267, 26.9239] }
  },

  // ── SHOPPING ──────────────────────────────────────────────────────────
  {
    title: "Chandni Chowk Market",
    description: "Delhi's oldest and busiest market. Find everything from spices and textiles to electronics and street food.",
    image: { url: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800", filename: "chandni_chowk" },
    price: 0, location: "Old Delhi", country: "India",
    category: "shopping", placeType: "bazaar", priceRange: "budget",
    openingHours: "10am - 8pm (Closed Sun)", amenities: [],
    phone: "", isVerified: true, averageRating: 4.3,
    geometry: { type: "Point", coordinates: [77.2300, 28.6562] }
  },
  {
    title: "Colaba Causeway, Mumbai",
    description: "Mumbai's famous street market for clothes, jewellery, antiques, and souvenirs. Great bargaining experience.",
    image: { url: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800", filename: "colaba_causeway" },
    price: 0, location: "Colaba, Mumbai", country: "India",
    category: "shopping", placeType: "street market", priceRange: "budget",
    openingHours: "11am - 10pm", amenities: [],
    phone: "", isVerified: false, averageRating: 4.2,
    geometry: { type: "Point", coordinates: [72.8330, 18.9150] }
  },
  {
    title: "Johari Bazaar, Jaipur",
    description: "Jaipur's famous jewellery market. Shop for precious gems, Kundan jewellery, and traditional Rajasthani handicrafts.",
    image: { url: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800", filename: "johari_bazaar" },
    price: 0, location: "Jaipur", country: "India",
    category: "shopping", placeType: "jewellery market", priceRange: "mid-range",
    openingHours: "10am - 8pm", amenities: [],
    phone: "", isVerified: true, averageRating: 4.4,
    geometry: { type: "Point", coordinates: [75.8235, 26.9200] }
  },
  {
    title: "Tibetan Market, Manali",
    description: "Colourful market selling Tibetan handicrafts, woollen shawls, thangkas, and Buddhist artefacts.",
    image: { url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800", filename: "tibetan_market" },
    price: 0, location: "Manali", country: "India",
    category: "shopping", placeType: "handicraft market", priceRange: "budget",
    openingHours: "9am - 9pm", amenities: [],
    phone: "", isVerified: false, averageRating: 4.3,
    geometry: { type: "Point", coordinates: [77.1900, 32.2410] }
  },
  {
    title: "Anjuna Flea Market, Goa",
    description: "Goa's legendary Wednesday flea market. Clothes, jewellery, spices, and live music in a vibrant atmosphere.",
    image: { url: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800", filename: "anjuna_flea" },
    price: 0, location: "Anjuna, Goa", country: "India",
    category: "shopping", placeType: "flea market", priceRange: "budget",
    openingHours: "Wed 8am - 6pm", amenities: [],
    phone: "", isVerified: false, averageRating: 4.1,
    geometry: { type: "Point", coordinates: [73.7420, 15.5740] }
  },

  // ── EMERGENCY ─────────────────────────────────────────────────────────
  {
    title: "AIIMS Delhi - Emergency",
    description: "All India Institute of Medical Sciences — India's premier public hospital with 24/7 emergency services.",
    image: { url: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800", filename: "aiims_delhi" },
    price: 0, location: "Ansari Nagar, Delhi", country: "India",
    category: "emergency", placeType: "hospital", priceRange: "free",
    openingHours: "24/7", amenities: ["Parking"],
    phone: "011-26588500", isVerified: true, averageRating: 4.0,
    geometry: { type: "Point", coordinates: [77.2100, 28.5672] }
  },
  {
    title: "Lilavati Hospital, Mumbai",
    description: "One of Mumbai's top private hospitals. 24/7 emergency, trauma care, and specialist services.",
    image: { url: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800", filename: "lilavati_mumbai" },
    price: 0, location: "Bandra, Mumbai", country: "India",
    category: "emergency", placeType: "hospital", priceRange: "mid-range",
    openingHours: "24/7", amenities: ["Parking", "AC"],
    phone: "022-26751000", isVerified: true, averageRating: 4.2,
    geometry: { type: "Point", coordinates: [72.8258, 19.0544] }
  },
  {
    title: "Police Station - Connaught Place",
    description: "Central Delhi police station. For emergencies, FIR registration, and tourist assistance.",
    image: { url: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800", filename: "police_cp" },
    price: 0, location: "Connaught Place, Delhi", country: "India",
    category: "emergency", placeType: "police station", priceRange: "free",
    openingHours: "24/7", amenities: [],
    phone: "100", isVerified: true, averageRating: 3.8,
    geometry: { type: "Point", coordinates: [77.2195, 28.6315] }
  },
  {
    title: "Apollo Pharmacy - Jaipur",
    description: "24-hour pharmacy in central Jaipur. Medicines, first aid, and health products always available.",
    image: { url: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=800", filename: "apollo_pharmacy" },
    price: 0, location: "MI Road, Jaipur", country: "India",
    category: "emergency", placeType: "pharmacy", priceRange: "budget",
    openingHours: "24/7", amenities: [],
    phone: "+91 141 510 0000", isVerified: true, averageRating: 4.1,
    geometry: { type: "Point", coordinates: [75.7950, 26.9100] }
  },
  {
    title: "Goa Medical College Hospital",
    description: "Main government hospital in Goa with 24/7 emergency services, trauma care, and specialist departments.",
    image: { url: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800", filename: "goa_hospital" },
    price: 0, location: "Panaji, Goa", country: "India",
    category: "emergency", placeType: "hospital", priceRange: "free",
    openingHours: "24/7", amenities: ["Parking"],
    phone: "0832-2458727", isVerified: true, averageRating: 3.9,
    geometry: { type: "Point", coordinates: [73.8278, 15.4909] }
  },

  // ── TRAVEL NEEDS ──────────────────────────────────────────────────────
  {
    title: "New Delhi Railway Station",
    description: "One of India's busiest railway stations. Connects to all major cities. Prepaid taxi, metro, and bus services available.",
    image: { url: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=800", filename: "ndls" },
    price: 0, location: "Paharganj, Delhi", country: "India",
    category: "travel", placeType: "railway station", priceRange: "free",
    openingHours: "24/7", amenities: ["Parking", "WiFi"],
    phone: "139", isVerified: true, averageRating: 3.7,
    geometry: { type: "Point", coordinates: [77.2195, 28.6431] }
  },
  {
    title: "Chhatrapati Shivaji Terminus",
    description: "UNESCO World Heritage railway station in Mumbai. A stunning Victorian Gothic structure and major transit hub.",
    image: { url: "https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?w=800", filename: "cst_mumbai" },
    price: 0, location: "Fort, Mumbai", country: "India",
    category: "travel", placeType: "railway station", priceRange: "free",
    openingHours: "24/7", amenities: ["Parking"],
    phone: "139", isVerified: true, averageRating: 4.2,
    geometry: { type: "Point", coordinates: [72.8353, 18.9402] }
  },
  {
    title: "Indira Gandhi International Airport",
    description: "India's busiest airport. Terminal 3 handles international flights. Metro connectivity to city centre.",
    image: { url: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800", filename: "igi_airport" },
    price: 0, location: "Aerocity, Delhi", country: "India",
    category: "travel", placeType: "airport", priceRange: "free",
    openingHours: "24/7", amenities: ["WiFi", "Parking", "AC"],
    phone: "0124-3376000", isVerified: true, averageRating: 4.1,
    geometry: { type: "Point", coordinates: [77.1025, 28.5562] }
  },
  {
    title: "ISBT Kashmere Gate, Delhi",
    description: "Delhi's largest inter-state bus terminal. Buses to Manali, Jaipur, Agra, Chandigarh, and all North India.",
    image: { url: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800", filename: "isbt_delhi" },
    price: 0, location: "Kashmere Gate, Delhi", country: "India",
    category: "travel", placeType: "bus stand", priceRange: "free",
    openingHours: "24/7", amenities: ["Parking"],
    phone: "011-23860290", isVerified: true, averageRating: 3.5,
    geometry: { type: "Point", coordinates: [77.2280, 28.6670] }
  },
  {
    title: "HP Petrol Pump - NH44",
    description: "24-hour Hindustan Petroleum fuel station on NH44. ATM, restrooms, and a small convenience store on-site.",
    image: { url: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800", filename: "hp_petrol" },
    price: 0, location: "Sonipat, Haryana", country: "India",
    category: "travel", placeType: "petrol pump", priceRange: "budget",
    openingHours: "24/7", amenities: ["Parking"],
    phone: "+91 98765 33001", isVerified: false, averageRating: 3.9,
    geometry: { type: "Point", coordinates: [77.0151, 28.9931] }
  },
  {
    title: "SBI ATM - Connaught Place",
    description: "State Bank of India ATM in the heart of Delhi. Accepts all major cards including international Visa/Mastercard.",
    image: { url: "https://images.unsplash.com/photo-1601597111158-2fceff292cdc?w=800", filename: "sbi_atm" },
    price: 0, location: "Connaught Place, Delhi", country: "India",
    category: "travel", placeType: "ATM", priceRange: "free",
    openingHours: "24/7", amenities: [],
    phone: "1800-11-2211", isVerified: true, averageRating: 3.8,
    geometry: { type: "Point", coordinates: [77.2167, 28.6328] }
  },

  // ── MORE STAY ──────────────────────────────────────────────────────────
  {
    title: "Houseboat on Dal Lake, Srinagar",
    description: "Experience the magic of Kashmir on a traditional wooden houseboat. Stunning views of the Himalayas and Dal Lake.",
    image: { url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800", filename: "dal_houseboat" },
    price: 3500, location: "Srinagar", country: "India",
    category: "stay", placeType: "houseboat", priceRange: "mid-range",
    openingHours: "24/7", amenities: ["Breakfast", "WiFi", "TV"],
    phone: "+91 98765 44001", isVerified: true, averageRating: 4.8,
    geometry: { type: "Point", coordinates: [74.7973, 34.0837] }
  },
  {
    title: "Desert Camp in Jaisalmer",
    description: "Spend a night under the stars in a luxury tent in the Thar Desert. Camel rides, folk music, and bonfire included.",
    image: { url: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800", filename: "jaisalmer_camp" },
    price: 2800, location: "Jaisalmer", country: "India",
    category: "stay", placeType: "desert camp", priceRange: "mid-range",
    openingHours: "24/7", amenities: ["Breakfast", "Parking"],
    phone: "+91 98765 44002", isVerified: true, averageRating: 4.7,
    geometry: { type: "Point", coordinates: [70.9083, 26.9157] }
  },
  {
    title: "Backpacker Hostel in Rishikesh",
    description: "Chill hostel by the Ganges. Perfect base for white-water rafting, yoga, and bungee jumping. Great rooftop cafe.",
    image: { url: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800", filename: "rishikesh_hostel" },
    price: 700, location: "Rishikesh", country: "India",
    category: "stay", placeType: "hostel", priceRange: "budget",
    openingHours: "24/7", amenities: ["WiFi", "Kitchen", "Parking"],
    phone: "+91 98765 44003", isVerified: false, averageRating: 4.4,
    geometry: { type: "Point", coordinates: [78.2676, 30.0869] }
  },
  {
    title: "Boutique Hotel in Pondicherry",
    description: "Charming French Quarter hotel in a restored colonial building. Cobblestone streets, sea breeze, and fine dining.",
    image: { url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800", filename: "pondy_hotel" },
    price: 3800, location: "Pondicherry", country: "India",
    category: "stay", placeType: "boutique hotel", priceRange: "luxury",
    openingHours: "24/7", amenities: ["WiFi", "AC", "Breakfast", "Pool"],
    phone: "+91 98765 44004", isVerified: true, averageRating: 4.6,
    geometry: { type: "Point", coordinates: [79.8083, 11.9416] }
  },
  {
    title: "Eco Resort in Coorg",
    description: "Sustainable eco-resort in the coffee hills of Coorg. Jungle walks, bird watching, and organic farm-to-table meals.",
    image: { url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800", filename: "coorg_eco" },
    price: 4200, location: "Coorg, Karnataka", country: "India",
    category: "stay", placeType: "eco resort", priceRange: "luxury",
    openingHours: "24/7", amenities: ["Breakfast", "Parking", "WiFi", "Pet-friendly"],
    phone: "+91 98765 44005", isVerified: true, averageRating: 4.8,
    geometry: { type: "Point", coordinates: [75.7382, 12.3375] }
  },

  // ── MORE FOOD ──────────────────────────────────────────────────────────
  {
    title: "Saravana Bhavan, Chennai",
    description: "World-famous South Indian vegetarian restaurant. Legendary idli, dosa, and filter coffee. Multiple outlets across Chennai.",
    image: { url: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=800", filename: "saravana_bhavan" },
    price: 200, location: "Chennai", country: "India",
    category: "food", placeType: "restaurant", priceRange: "budget",
    openingHours: "6am - 11pm", amenities: ["AC"],
    phone: "+91 44 2815 0077", isVerified: true, averageRating: 4.6,
    geometry: { type: "Point", coordinates: [80.2707, 13.0827] }
  },
  {
    title: "Peshwai Restaurant, Pune",
    description: "Authentic Maharashtrian thali restaurant. Try the traditional puran poli, varan bhaat, and sol kadhi.",
    image: { url: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800", filename: "peshwai_pune" },
    price: 350, location: "Pune", country: "India",
    category: "food", placeType: "restaurant", priceRange: "budget",
    openingHours: "11am - 3:30pm, 7pm - 11pm", amenities: ["AC", "Parking"],
    phone: "+91 98765 55001", isVerified: false, averageRating: 4.3,
    geometry: { type: "Point", coordinates: [73.8567, 18.5204] }
  },
  {
    title: "Wangjom Café, Imphal",
    description: "Cozy café in Manipur serving traditional Meitei cuisine. Try the eromba, singju, and local rice beer.",
    image: { url: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800", filename: "wangjom_imphal" },
    price: 180, location: "Imphal", country: "India",
    category: "food", placeType: "cafe", priceRange: "budget",
    openingHours: "8am - 9pm", amenities: ["WiFi"],
    phone: "+91 98765 55002", isVerified: false, averageRating: 4.5,
    geometry: { type: "Point", coordinates: [93.9368, 24.8170] }
  },
  {
    title: "Lakeview Café, Nainital",
    description: "Scenic café overlooking Naini Lake. Perfect for hot maggi, chai, and momos on a misty mountain morning.",
    image: { url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800", filename: "nainital_cafe" },
    price: 300, location: "Nainital", country: "India",
    category: "food", placeType: "cafe", priceRange: "budget",
    openingHours: "7am - 9pm", amenities: ["WiFi"],
    phone: "+91 98765 55003", isVerified: false, averageRating: 4.4,
    geometry: { type: "Point", coordinates: [79.4636, 29.3919] }
  },
  {
    title: "Fish Curry House, Kochi",
    description: "Authentic Kerala seafood restaurant in Fort Kochi. Fresh catch daily — try the karimeen pollichathu and prawn moilee.",
    image: { url: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800", filename: "kochi_fish" },
    price: 600, location: "Fort Kochi, Kerala", country: "India",
    category: "food", placeType: "seafood restaurant", priceRange: "mid-range",
    openingHours: "12pm - 10pm", amenities: ["AC"],
    phone: "+91 98765 55004", isVerified: true, averageRating: 4.7,
    geometry: { type: "Point", coordinates: [76.2144, 9.9312] }
  },

  // ── MORE TOURIST SPOTS ─────────────────────────────────────────────────
  {
    title: "Mysore Palace",
    description: "One of India's most visited monuments. The illuminated palace on Sunday evenings is a breathtaking spectacle.",
    image: { url: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800", filename: "mysore_palace" },
    price: 70, location: "Mysore, Karnataka", country: "India",
    category: "tourist", placeType: "palace", priceRange: "budget",
    openingHours: "10am - 5:30pm", amenities: ["Parking"],
    phone: "+91 821 242 1051", isVerified: true, averageRating: 4.7,
    geometry: { type: "Point", coordinates: [76.6552, 12.3052] }
  },
  {
    title: "Sundarbans National Park",
    description: "UNESCO World Heritage mangrove forest and tiger reserve. Boat safaris through the world's largest delta.",
    image: { url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800", filename: "sundarbans" },
    price: 200, location: "West Bengal", country: "India",
    category: "tourist", placeType: "national park", priceRange: "budget",
    openingHours: "Sep - Mar, 8am - 4pm", amenities: ["Parking"],
    phone: "+91 98765 66001", isVerified: true, averageRating: 4.6,
    geometry: { type: "Point", coordinates: [88.8832, 21.9497] }
  },
  {
    title: "Charminar, Hyderabad",
    description: "The iconic 16th-century mosque and monument at the heart of old Hyderabad. Surrounded by bustling bazaars.",
    image: { url: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800", filename: "charminar" },
    price: 25, location: "Hyderabad", country: "India",
    category: "tourist", placeType: "monument", priceRange: "budget",
    openingHours: "9:30am - 5:30pm", amenities: [],
    phone: "+91 40 2452 1443", isVerified: true, averageRating: 4.5,
    geometry: { type: "Point", coordinates: [78.4744, 17.3616] }
  },
  {
    title: "Kaziranga National Park",
    description: "Home to two-thirds of the world's one-horned rhinoceroses. UNESCO World Heritage Site in Assam.",
    image: { url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800", filename: "kaziranga" },
    price: 250, location: "Golaghat, Assam", country: "India",
    category: "tourist", placeType: "national park", priceRange: "budget",
    openingHours: "Nov - Apr, 7am - 5pm", amenities: ["Parking"],
    phone: "+91 98765 66002", isVerified: true, averageRating: 4.8,
    geometry: { type: "Point", coordinates: [93.3700, 26.5775] }
  },
  {
    title: "Radhanagar Beach, Andaman",
    description: "Voted Asia's best beach. Crystal clear turquoise water, white sand, and stunning sunsets. No crowds.",
    image: { url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", filename: "radhanagar_beach" },
    price: 0, location: "Havelock Island, Andaman", country: "India",
    category: "tourist", placeType: "beach", priceRange: "free",
    openingHours: "6am - 6pm", amenities: [],
    phone: "", isVerified: true, averageRating: 4.9,
    geometry: { type: "Point", coordinates: [92.9376, 11.9810] }
  },

  // ── MORE SHOPPING ──────────────────────────────────────────────────────
  {
    title: "Dilli Haat, New Delhi",
    description: "Open-air craft bazaar showcasing handicrafts from all Indian states. Food stalls, cultural performances, and unique souvenirs.",
    image: { url: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800", filename: "dilli_haat" },
    price: 30, location: "INA, New Delhi", country: "India",
    category: "shopping", placeType: "craft market", priceRange: "budget",
    openingHours: "10:30am - 10pm", amenities: ["Parking"],
    phone: "011-24673122", isVerified: true, averageRating: 4.4,
    geometry: { type: "Point", coordinates: [77.2090, 28.5726] }
  },
  {
    title: "Laad Bazaar, Hyderabad",
    description: "Famous for lac bangles, pearls, and bridal jewellery. Located near Charminar in the heart of old Hyderabad.",
    image: { url: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800", filename: "laad_bazaar" },
    price: 0, location: "Hyderabad", country: "India",
    category: "shopping", placeType: "jewellery market", priceRange: "budget",
    openingHours: "10am - 9pm", amenities: [],
    phone: "", isVerified: false, averageRating: 4.3,
    geometry: { type: "Point", coordinates: [78.4730, 17.3610] }
  },
  {
    title: "Linking Road, Mumbai",
    description: "Mumbai's most popular street shopping destination. Clothes, shoes, accessories, and street food at great prices.",
    image: { url: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800", filename: "linking_road" },
    price: 0, location: "Bandra, Mumbai", country: "India",
    category: "shopping", placeType: "street market", priceRange: "budget",
    openingHours: "11am - 10pm", amenities: [],
    phone: "", isVerified: false, averageRating: 4.0,
    geometry: { type: "Point", coordinates: [72.8347, 19.0607] }
  },

  // ── MORE EMERGENCY ─────────────────────────────────────────────────────
  {
    title: "Fortis Hospital, Bengaluru",
    description: "Multi-specialty hospital with 24/7 emergency care. Advanced trauma centre and ICU facilities.",
    image: { url: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800", filename: "fortis_blr" },
    price: 0, location: "Bannerghatta Road, Bengaluru", country: "India",
    category: "emergency", placeType: "hospital", priceRange: "mid-range",
    openingHours: "24/7", amenities: ["Parking", "AC"],
    phone: "+91 80 6621 4444", isVerified: true, averageRating: 4.3,
    geometry: { type: "Point", coordinates: [77.5990, 12.8950] }
  },
  {
    title: "Tourist Police Post - Jaipur",
    description: "Dedicated tourist police assistance centre near Hawa Mahal. Help with lost documents, complaints, and emergencies.",
    image: { url: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800", filename: "tourist_police_jaipur" },
    price: 0, location: "Jaipur", country: "India",
    category: "emergency", placeType: "police station", priceRange: "free",
    openingHours: "24/7", amenities: [],
    phone: "1800-180-6030", isVerified: true, averageRating: 4.0,
    geometry: { type: "Point", coordinates: [75.8270, 26.9240] }
  },

  // ── MORE TRAVEL NEEDS ──────────────────────────────────────────────────
  {
    title: "Kempegowda International Airport",
    description: "Bengaluru's international airport. Well-connected to city via Namma Metro. Multiple terminals for domestic and international flights.",
    image: { url: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800", filename: "blr_airport" },
    price: 0, location: "Devanahalli, Bengaluru", country: "India",
    category: "travel", placeType: "airport", priceRange: "free",
    openingHours: "24/7", amenities: ["WiFi", "Parking", "AC"],
    phone: "+91 80 6678 2050", isVerified: true, averageRating: 4.3,
    geometry: { type: "Point", coordinates: [77.7081, 13.1986] }
  },
  // ── BOATS ─────────────────────────────────────────────────────────────
  {
    title: "Shikara Boat Ride, Dal Lake",
    description: "Glide across the serene Dal Lake on a traditional Shikara boat. Watch the floating gardens and houseboats at sunset.",
    image: { url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800", filename: "shikara_dal" },
    price: 800, location: "Srinagar", country: "India",
    category: "tourist", placeType: "boat ride", priceRange: "budget",
    openingHours: "6am - 7pm", amenities: [],
    phone: "+91 98765 77001", isVerified: true, averageRating: 4.8,
    geometry: { type: "Point", coordinates: [74.8000, 34.0900] }
  },
  {
    title: "Backwater Boat Cruise, Alleppey",
    description: "Cruise through Kerala's famous backwaters on a traditional kettuvallam houseboat. Coconut groves, paddy fields, and village life.",
    image: { url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", filename: "alleppey_boat" },
    price: 3500, location: "Alleppey, Kerala", country: "India",
    category: "tourist", placeType: "boat cruise", priceRange: "mid-range",
    openingHours: "8am - 6pm", amenities: ["Breakfast"],
    phone: "+91 98765 77002", isVerified: true, averageRating: 4.9,
    geometry: { type: "Point", coordinates: [76.3388, 9.4981] }
  },
  {
    title: "Ganga Aarti Boat, Varanasi",
    description: "Watch the spectacular Ganga Aarti ceremony from a boat on the holy Ganges. An unforgettable spiritual experience.",
    image: { url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800", filename: "ganga_boat" },
    price: 500, location: "Varanasi", country: "India",
    category: "tourist", placeType: "boat ride", priceRange: "budget",
    openingHours: "5am - 8pm", amenities: [],
    phone: "+91 98765 77003", isVerified: false, averageRating: 4.7,
    geometry: { type: "Point", coordinates: [83.0100, 25.3100] }
  },

  // ── BEACH ──────────────────────────────────────────────────────────────
  {
    title: "Palolem Beach Stay, Goa",
    description: "Crescent-shaped paradise beach in South Goa. Calm waters, beach huts, and stunning sunsets. Perfect for swimming.",
    image: { url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", filename: "palolem_beach" },
    price: 1500, location: "Palolem, South Goa", country: "India",
    category: "stay", placeType: "beach hut", priceRange: "budget",
    openingHours: "24/7", amenities: ["Parking"],
    phone: "+91 98765 88001", isVerified: false, averageRating: 4.6,
    geometry: { type: "Point", coordinates: [74.0233, 15.0100] }
  },
  {
    title: "Marina Beach, Chennai",
    description: "The world's second longest urban beach. Morning walks, street food, and spectacular sunrises on the Bay of Bengal.",
    image: { url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800", filename: "marina_beach" },
    price: 0, location: "Chennai", country: "India",
    category: "tourist", placeType: "beach", priceRange: "free",
    openingHours: "Open all day", amenities: [],
    phone: "", isVerified: true, averageRating: 4.3,
    geometry: { type: "Point", coordinates: [80.2785, 13.0500] }
  },

  // ── MOUNTAINS ─────────────────────────────────────────────────────────
  {
    title: "Rohtang Pass Trek, Manali",
    description: "High-altitude mountain pass at 3,978m. Snow-capped peaks, glaciers, and breathtaking Himalayan views year-round.",
    image: { url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800", filename: "rohtang_pass" },
    price: 200, location: "Manali", country: "India",
    category: "tourist", placeType: "mountain pass", priceRange: "budget",
    openingHours: "May - Nov, 8am - 5pm", amenities: ["Parking"],
    phone: "", isVerified: true, averageRating: 4.7,
    geometry: { type: "Point", coordinates: [77.2500, 32.3700] }
  },
  {
    title: "Kedarkantha Trek Base Camp",
    description: "Popular winter trek in Uttarakhand. Dense pine forests, frozen lakes, and panoramic views of Himalayan peaks.",
    image: { url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800", filename: "kedarkantha" },
    price: 4500, location: "Sankri, Uttarakhand", country: "India",
    category: "stay", placeType: "mountain camp", priceRange: "mid-range",
    openingHours: "Nov - Apr", amenities: ["Breakfast", "Parking"],
    phone: "+91 98765 99001", isVerified: true, averageRating: 4.8,
    geometry: { type: "Point", coordinates: [78.2000, 31.0200] }
  },
  {
    title: "Tiger Hill Sunrise, Darjeeling",
    description: "Watch the golden sunrise over Kanchenjunga from Tiger Hill. On clear days, you can see Mount Everest.",
    image: { url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800", filename: "tiger_hill" },
    price: 100, location: "Darjeeling", country: "India",
    category: "tourist", placeType: "mountain viewpoint", priceRange: "budget",
    openingHours: "4am - 8am (sunrise)", amenities: ["Parking"],
    phone: "", isVerified: true, averageRating: 4.8,
    geometry: { type: "Point", coordinates: [88.2636, 27.0400] }
  },

  // ── CAMPING ────────────────────────────────────────────────────────────
  {
    title: "Camping by Chopta, Uttarakhand",
    description: "Camp in the 'Mini Switzerland of India'. Meadows, rhododendron forests, and stunning views of Tungnath temple.",
    image: { url: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800", filename: "chopta_camp" },
    price: 1200, location: "Chopta, Uttarakhand", country: "India",
    category: "stay", placeType: "camping", priceRange: "budget",
    openingHours: "Apr - Nov", amenities: ["Breakfast"],
    phone: "+91 98765 99002", isVerified: false, averageRating: 4.7,
    geometry: { type: "Point", coordinates: [79.2200, 30.5200] }
  },
  {
    title: "Spiti Valley Camping",
    description: "Remote high-altitude camping in the cold desert of Spiti. Stargazing, ancient monasteries, and raw Himalayan beauty.",
    image: { url: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800", filename: "spiti_camp" },
    price: 1800, location: "Kaza, Spiti Valley", country: "India",
    category: "stay", placeType: "camping", priceRange: "budget",
    openingHours: "Jun - Oct", amenities: ["Breakfast"],
    phone: "+91 98765 99003", isVerified: false, averageRating: 4.9,
    geometry: { type: "Point", coordinates: [78.0700, 32.2300] }
  },
  {
    title: "Camping at Coorg Coffee Estate",
    description: "Overnight camping in a working coffee plantation. Bonfire, stargazing, and wake up to the aroma of fresh coffee.",
    image: { url: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800", filename: "coorg_camp" },
    price: 2200, location: "Coorg, Karnataka", country: "India",
    category: "stay", placeType: "camping", priceRange: "mid-range",
    openingHours: "Year-round", amenities: ["Breakfast", "Parking"],
    phone: "+91 98765 99004", isVerified: true, averageRating: 4.6,
    geometry: { type: "Point", coordinates: [75.7500, 12.3500] }
  },

  // ── TEMPLES ────────────────────────────────────────────────────────────
  {
    title: "Golden Temple, Amritsar",
    description: "The holiest shrine in Sikhism. The stunning gold-plated temple reflects in the sacred Amrit Sarovar. Free langar served 24/7.",
    image: { url: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800", filename: "golden_temple" },
    price: 0, location: "Amritsar", country: "India",
    category: "tourist", placeType: "temple", priceRange: "free",
    openingHours: "Open 24/7", amenities: [],
    phone: "+91 183 255 3957", isVerified: true, averageRating: 4.9,
    geometry: { type: "Point", coordinates: [74.8765, 31.6200] }
  },
  {
    title: "Kedarnath Temple, Uttarakhand",
    description: "One of the 12 Jyotirlingas at 3,583m altitude. A sacred pilgrimage through stunning Himalayan scenery.",
    image: { url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800", filename: "kedarnath" },
    price: 0, location: "Kedarnath, Uttarakhand", country: "India",
    category: "tourist", placeType: "temple", priceRange: "free",
    openingHours: "May - Nov, 6am - 8pm", amenities: [],
    phone: "", isVerified: true, averageRating: 4.9,
    geometry: { type: "Point", coordinates: [79.0669, 30.7352] }
  },
  {
    title: "Tirupati Balaji Temple",
    description: "The richest and most visited temple in the world. Dedicated to Lord Venkateswara on the Tirumala hills.",
    image: { url: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800", filename: "tirupati" },
    price: 300, location: "Tirupati, Andhra Pradesh", country: "India",
    category: "tourist", placeType: "temple", priceRange: "budget",
    openingHours: "2:30am - 1am", amenities: ["Parking"],
    phone: "0877-2277777", isVerified: true, averageRating: 4.8,
    geometry: { type: "Point", coordinates: [79.3474, 13.6288] }
  }
];
