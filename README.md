# 🧭 Raaही — Your Travel Companion

> *"Discover. Stay. Explore."*

Raaही (meaning "traveller" in Hindi) is a full-stack travel discovery and booking platform built for Indian travellers. Find **places to stay, eat, explore, shop, and get help** across India — all in one place.

![Node.js](https://img.shields.io/badge/Node.js-20.19.6-green)
![Express](https://img.shields.io/badge/Express-5.2.1-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-brightgreen)
![License](https://img.shields.io/badge/License-ISC-yellow)

---

## ✨ Features

- **6 categories** — Stay, Food, Tourist, Shopping, Emergency, Travel Needs
- **69 listings** across 20+ Indian cities with real coordinates
- Smart search + category filter + geolocation-based search
- Full-screen interactive map with colour-coded markers
- Nearby places within 5km on every listing page
- Booking system with calendar + Razorpay payment gateway
- User dashboard — My Listings, Saved Places, My Reviews
- Wishlist (❤️ save any listing, AJAX toggle)
- Reviews with star ratings, helpful votes, sort options, avatar
- Dark mode toggle (persists via localStorage)
- Mobile bottom navigation bar
- Multi-step listing form
- Auto-dismiss toast notifications
- GST tax toggle on listing cards
- PWA manifest
- Rate limiting on auth routes

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Backend | Node.js + Express.js v5 |
| Database | MongoDB + Mongoose ODM |
| Frontend | EJS + Bootstrap 5 |
| Auth | Passport.js (local strategy) |
| Images | Cloudinary |
| Maps | Leaflet.js + OpenStreetMap |
| Geocoding | Nominatim API (free) |
| Payments | Razorpay |
| Validation | Joi |
| Pagination | mongoose-paginate-v2 |
| Rate Limiting | express-rate-limit |

---

## 📁 Project Structure

```
raahi/
├── controllers/         listing, review, user, dashboard, booking, mapController
├── models/              listing, user, review, booking
├── routes/              listing, review, user, dashboard, booking, map
├── views/
│   ├── layouts/         boilerplate.ejs
│   ├── includes/        navbar, footer, flash
│   ├── listings/        index, show, new, edit, book, search, error
│   ├── users/           login, signup
│   ├── bookings/        index
│   ├── dashboard.ejs
│   └── map.ejs
├── public/
│   ├── css/             raahi.css, darkmode.css, style.css, rating.css
│   ├── js/              map, fullmap, search, darkmode, dashboard, listing-form
│   └── manifest.json
├── init/                data.js, index.js, seed-reviews.js
├── middleware.js
├── schema.js
├── cloudConfig.js
└── app.js
```

---

## 🚀 Installation

```bash
git clone https://github.com/Shaili-Vishwakarma/Raahi---your-travel-companion.git
cd Raahi---your-travel-companion
npm install --legacy-peer-deps
```

---

## 🔐 Environment Variables

Create a `.env` file:

```env
SESSION_SECRET=your_session_secret

CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret

# Uncomment for Atlas, leave commented for local MongoDB
# ATLASDB_URL=mongodb+srv://user:pass@cluster.mongodb.net/raahi

# Razorpay test keys — https://dashboard.razorpay.com (no credit card needed)
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

---

## ▶️ Running the App

```bash
node app.js
# Visit: http://localhost:3000/listings
```

---

## 🌱 Seeding Data

```bash
# Seed 69 listings (auto-creates demo user if none exists)
node init/index.js

# Add 4-5 reviews per listing from 15 reviewers
node init/seed-reviews.js
```

**Demo credentials** — username: `demo` / password: `demo1234`

**Reviewer accounts** (password: `pass1234`) — arjun, shubham, shruti, shivani, anjali, alex, kelly, jenny, michel, robert, john, david, sandra, olivia, sofia

---

## 🛣️ Key Routes

| Route | Description |
|---|---|
| `GET /listings` | All listings (paginated, filterable) |
| `GET /listings?category=food` | Filter by category |
| `GET /listings?search=mumbai` | Text search |
| `GET /listings?lat=19.07&lng=72.87` | Geo search (50km radius) |
| `GET /listings/:id` | Listing detail page |
| `GET /listings/:id/book` | Booking calendar |
| `POST /listings/:id/book/order` | Create Razorpay order |
| `POST /listings/:id/book/verify` | Verify payment |
| `POST /listings/:id/save` | Toggle wishlist |
| `GET /map` | Full-screen map |
| `GET /dashboard` | User dashboard |
| `GET /bookings` | My bookings |

---

## �️ MongoDB Design

4 collections: `listings`, `users`, `reviews`, `bookings`

**Key MongoDB features used:**

| Feature | Usage in Raaही |
|---|---|
| `$nearSphere` + `2dsphere` index | Nearby places within 5km |
| `$push` / `$pull` | Reviews array, wishlist toggle |
| `$inc` | View counter per listing |
| `populate()` | Reviews → authors, listings → owner |
| `paginate()` | 12 listings per page |
| Mongoose post-hook | Cascade delete reviews on listing delete |
| `mongoose-paginate-v2` | Pagination plugin |

---

## � Payment Flow (Razorpay)

1. User selects dates on calendar
2. `POST /listings/:id/book/order` → creates Razorpay order, saves pending booking
3. Razorpay checkout popup opens
4. User pays → `POST /listings/:id/book/verify` → HMAC-SHA256 signature verified
5. Booking status updated to `confirmed`, paymentStatus to `paid`

---

## 👤 Author

**Shaili Vishwakarma**

---

## 📄 License

ISC
