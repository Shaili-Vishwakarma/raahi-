# Raaही — Your Travel Companion
## Leveraging MongoDB as a Document-Oriented NoSQL Database to Understand Real-World Data Management in a Full-Stack Travel Application

---

**Subject:** NoSQL Database Systems  
**Author:** Shaili Vishwakarma  
**Tech Stack:** Node.js · Express.js · MongoDB · Mongoose · EJS · Socket.io  
**Repository:** [GitHub — Raaही](https://github.com/Shaili-Vishwakarma/Raahi---your-travel-companion)

---

## Table of Contents

1. [Aim](#1-aim)
2. [Software Requirements](#2-software-requirements)
3. [Learning Objectives](#3-learning-objectives)
4. [Introduction to MongoDB](#4-introduction-to-mongodb)
5. [Why MongoDB? Why Not Other NoSQL?](#5-why-mongodb-why-not-other-nosql)
6. [System Architecture & Workflow](#6-system-architecture--workflow)
7. [Frontend Description](#7-frontend-description)
8. [Backend Description](#8-backend-description)
9. [Database Schema & Description](#9-database-schema--description)
10. [MongoDB Operations in Raaही](#10-mongodb-operations-in-raaही)
11. [Advantages of MongoDB](#11-advantages-of-mongodb)
12. [Limitations of MongoDB](#12-limitations-of-mongodb)
13. [Conclusion](#13-conclusion)
14. [Future Scope](#14-future-scope)
15. [References](#15-references)

---

## 1. Aim

### Primary Aim

To design and develop a full-stack travel companion web application — **Raaही** — that demonstrates the practical application of MongoDB (a document-oriented NoSQL database) in managing complex, evolving, and geospatially-aware real-world data.

### Specific Aims

- Implement MongoDB's document model to store heterogeneous travel data (stays, food, experiences, stories, bookings, chats)
- Demonstrate MongoDB's geospatial indexing (`2dsphere`) for location-based features
- Show how NoSQL schema flexibility enables rapid feature addition without migrations
- Compare MongoDB against other NoSQL types to justify its selection
- Build a production-grade application that showcases MongoDB's strengths in a real use case

---

## 2. Software Requirements

### Backend

| Software | Version | Purpose |
|---|---|---|
| Node.js | v20.19.6 | JavaScript runtime |
| Express.js | v5.2.1 | Web application framework |
| Mongoose | v9.1.2 | MongoDB ODM (Object Document Mapper) |
| mongoose-paginate-v2 | v1.x | Pagination plugin |
| Passport.js | v0.7.0 | Authentication middleware |
| Socket.io | v4.x | Real-time WebSocket for chat |
| Razorpay | v2.x | Payment gateway |
| Multer | v2.0.2 | File upload middleware |
| Joi | v18.0.2 | Schema validation |
| express-rate-limit | v7.x | Rate limiting on auth routes |

### Database

| Software | Version | Purpose |
|---|---|---|
| MongoDB | v7.x | Primary NoSQL database |
| MongoDB Atlas | Cloud | Production database hosting with replication |

### Frontend

| Software | Version | Purpose |
|---|---|---|
| EJS | v3.1.10 | Server-side templating engine |
| Bootstrap | v5.3.8 | Responsive CSS framework |
| Leaflet.js | v1.9.4 | Interactive maps |
| OpenStreetMap | — | Free map tiles (no API key) |
| Nominatim API | — | Free geocoding service |
| Overpass API | — | Real-world nearby places (OSM) |

### Development Tools

- VS Code / Kiro IDE
- Git & GitHub for version control
- Cloudinary for cloud image storage
- dotenv for environment variable management

---

## 3. Learning Objectives

By the end of this project, the following concepts are demonstrated:

1. **NoSQL Fundamentals** — Document model vs relational model; when to use NoSQL over SQL
2. **MongoDB Core Operations** — CRUD operations, aggregation, indexing, population (JOIN equivalent)
3. **Geospatial Queries** — `2dsphere` index, `$nearSphere`, `$geoNear` for location-based features
4. **Schema Design Patterns** — Embedding vs referencing; hybrid approach for different data relationships
5. **Mongoose ODM** — Schema definition, middleware hooks, virtual fields, plugins
6. **Real-World Data Modeling** — Designing schemas for users, listings, reviews, bookings, conversations
7. **NoSQL Comparison** — Evaluating Redis, Cassandra, DynamoDB, Neo4j against MongoDB for this use case
8. **Scalability Concepts** — Horizontal scaling, sharding, replication via MongoDB Atlas
9. **Full-Stack Integration** — How MongoDB connects to Express.js backend and EJS frontend
10. **Production Considerations** — Indexing strategy, pagination, rate limiting, session management

---

## 4. Introduction to MongoDB

### What is MongoDB?

MongoDB is an open-source, document-oriented NoSQL database developed by MongoDB Inc. in 2009. Unlike relational databases that store data in rows and columns, MongoDB stores data as **BSON documents** (Binary JSON) — flexible, JSON-like structures that can contain nested objects, arrays, and mixed data types.

**Key characteristics:**

- **Schema-less** — documents in the same collection can have different fields
- **Horizontally scalable** — data can be distributed across multiple servers (sharding)
- **High availability** — built-in replication with automatic failover
- **Rich query language** — supports filtering, sorting, aggregation, geospatial queries
- **ACID transactions** — multi-document transactions supported since v4.0

### How MongoDB is Used in Raaही

Raaही uses MongoDB as its **sole database** for all persistent data. The application connects via Mongoose ODM, which provides schema validation, middleware hooks, and a clean API over MongoDB's native driver.

**Database connection:**

```javascript
// app.js
mongoose.connect(process.env.ATLASDB_URL || 'mongodb://127.0.0.1:27017/raahi');
```

**Collections in Raaही's MongoDB database:**

| Collection | Documents | Purpose |
|---|---|---|
| `listings` | 69 | Stays and food places with geo coordinates |
| `users` | 20+ | Registered users with saved listings |
| `reviews` | 300+ | Star ratings with helpful votes |
| `bookings` | Dynamic | Razorpay payment records |
| `conversations` | Dynamic | Real-time chat messages |
| `experiences` | 10 | Tour guide bookings |
| `posts` | 12 | Community travel stories |

---

## 5. Why MongoDB? Why Not Other NoSQL?

### The Core Question: Which NoSQL Fits Raaही's Data?

**Raaही's data characteristics:**
- Listings have nested objects (image, geometry, amenities array)
- Schema evolved 8+ times during development (new fields added without migration)
- Location-based queries needed (nearby places within 5km)
- Multiple related collections (users, listings, reviews, bookings, chats)
- Mixed query patterns (filter by category + text search + geo proximity)

---

### Redis — Key-Value Store ❌

**What it is:** Stores data as simple key:value pairs. Excellent for caching and sessions.

**Why NOT for Raaही:**

```
Key: "listing:123"
Value: "{title: 'Homestay', price: 1800, ...}"  ← stored as string blob
```

- Cannot query `WHERE category = 'food' AND location NEAR Mumbai`
- No geospatial support
- No array operators (`$push`, `$pull`)
- Every filter requires loading ALL data into memory

**Verdict:** Suitable as a cache layer only, not a primary database.

---

### Apache Cassandra — Column-Family Store ❌

**What it is:** Designed for write-heavy, time-series, append-only data at massive scale.

**Why NOT for Raaही:**

- Must design tables around queries at schema creation time
- Adding `category` filter + `location` filter + `search` in one query requires **3 separate tables**
- No ad-hoc queries — every new filter requires a new table redesign
- No native geospatial support

```
// In Cassandra, this single MongoDB query...
Listing.find({ category: 'food', geometry: { $nearSphere: ... } })

// ...would require 3 separate pre-designed tables:
listings_by_category
listings_by_location
listings_by_category_and_location
```

**Verdict:** Wrong data model for a travel application with dynamic filters.

---

### Amazon DynamoDB — Key-Value + Document ❌

**What it is:** AWS managed NoSQL, excellent for serverless applications.

**Why NOT for Raaही:**

- No native geospatial queries — needs a separate ElasticSearch cluster
- No regex search — `?search=mumbai` requires a full table scan
- Pay per read/write unit — expensive for a read-heavy travel app
- No Mongoose equivalent — requires raw AWS SDK calls
- The nearby places feature alone would need: DynamoDB + Lambda + ElasticSearch = 3 services

**Verdict:** Adds infrastructure complexity with no geo support.

---

### Neo4j — Graph Database ❌

**What it is:** Stores data as nodes and edges. Perfect when relationships ARE the data.

**Why NOT for Raaही:**

- Graph traversal overhead is unnecessary when the listing document itself is the core data
- Fetching a listing with reviews in MongoDB: **2 queries**
- Same in Neo4j: traverse Listing → HAS_REVIEW → Review → WRITTEN_BY → User nodes
- No native geospatial support

**Verdict:** Right tool for social networks, wrong for travel listings.

---

### MongoDB — Document Store ✅

**Why MongoDB wins for Raaही:**

| Feature | MongoDB Capability | Raaही Usage |
|---|---|---|
| Nested documents | Store image, geometry, amenities inside listing | Single query fetches complete listing |
| `$nearSphere` + `2dsphere` | Native geospatial | Nearby places within 5km |
| `$push` / `$pull` | Atomic array operations | Add/remove reviews, wishlist |
| `$inc` | Atomic counter | View count per listing |
| `populate()` | Cross-collection references | Reviews → Authors, Listings → Owners |
| Schema flexibility | Add fields without migration | Added 8 new fields during development |
| Mongoose hooks | Middleware | Cascade delete reviews on listing delete |
| Paginate plugin | Built-in pagination | 12 listings per page |
| Text index | Full-text search | Search by title, location, description |
| Atlas | Free cloud hosting | Production deployment |

> **One-line justification:**  
> *"MongoDB is the only NoSQL database that combines document storage, native geospatial indexing, atomic array operations, and ad-hoc multi-field queries in a single system — without needing additional services. For Raaही, replacing MongoDB with any other NoSQL would require 2–3 additional tools to replicate the same functionality."*

---

## 6. System Architecture & Workflow

### System Architecture Diagram

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENT (Browser)                      │
│  EJS Templates + Bootstrap 5 + Leaflet.js + Socket.io   │
└──────────────────────┬──────────────────────────────────┘
                       │ HTTP / WebSocket
┌──────────────────────▼──────────────────────────────────┐
│                  EXPRESS.JS SERVER                       │
│                                                          │
│  Routes → Middleware → Controllers                       │
│  ┌─────────┐ ┌──────────┐ ┌──────────┐ ┌────────────┐  │
│  │Listings │ │Experiences│ │  Posts   │ │  Bookings  │  │
│  └─────────┘ └──────────┘ └──────────┘ └────────────┘  │
│  ┌─────────┐ ┌──────────┐ ┌──────────┐ ┌────────────┐  │
│  │  Users  │ │  Reviews │ │   Chat   │ │   Nearby   │  │
│  └─────────┘ └──────────┘ └──────────┘ └────────────┘  │
│                                                          │
│  Passport.js (Auth) · Joi (Validation) · Multer (Files) │
└──────────────────────┬──────────────────────────────────┘
                       │ Mongoose ODM
┌──────────────────────▼──────────────────────────────────┐
│                    MONGODB ATLAS                         │
│                                                          │
│  listings · users · reviews · bookings                   │
│  conversations · experiences · posts                     │
│                                                          │
│  Indexes: 2dsphere (geo) · text (search) · _id          │
└─────────────────────────────────────────────────────────┘
         │                    │                │
┌────────▼──────┐  ┌──────────▼────┐  ┌───────▼──────┐
│  Cloudinary   │  │   Razorpay    │  │  Overpass API │
│ (Image Store) │  │  (Payments)   │  │ (Nearby OSM)  │
└───────────────┘  └───────────────┘  └──────────────┘
```

### Request-Response Workflow

**1. Browsing Listings**
```
User visits /listings
→ GET /listings?category=food
→ Express router matches route
→ listingController.index() executes
→ Listing.paginate({ category: 'food' }, { page: 1, limit: 12 })
→ MongoDB returns 12 documents
→ EJS renders HTML and sends to browser
```

**2. Viewing a Listing**
```
User clicks a listing
→ GET /listings/:id
→ Listing.findById(id).populate('review').populate('owner')
→ MongoDB: 3 queries (listing + reviews + users)
→ $inc views counter (atomic)
→ $nearSphere query for nearby places within 5km
→ EJS renders full page with map, reviews, nearby places
```

**3. Booking a Stay**
```
User selects dates and clicks Pay
→ POST /listings/:id/book/order
→ Razorpay creates order
→ Booking saved to MongoDB (status: pending)
→ Razorpay popup opens in browser
→ User pays
→ POST /listings/:id/book/verify
→ HMAC-SHA256 signature verified
→ Booking updated (status: confirmed, paymentStatus: paid)
```

**4. Real-Time Chat**
```
User clicks "Message Host"
→ GET /chat/start/:listingId
→ Conversation created/found in MongoDB
→ Socket.io room joined
→ Messages sent via WebSocket
→ Saved to MongoDB conversation.messages array
→ Delivered to recipient in real time
```

---

## 7. Frontend Description

**Technology:** EJS (Embedded JavaScript) — server-side rendering

### Pages

| Page | Route | Description |
|---|---|---|
| Homepage | `/` | Hero, nearby recommendations, popular stays, experiences, stories |
| Listings | `/listings` | Grid with filter bar (Stay/Food), pagination, tax toggle |
| Listing Detail | `/listings/:id` | Full info, amenities, host, map, nearby, reviews, booking |
| Experiences | `/experiences` | Tour guide cards with duration, includes, guide info |
| Experience Detail | `/experiences/:id` | Guide profile, call/chat buttons, booking |
| Travel Stories | `/posts` | Photo grid with captions, likes, comments |
| Full Map | `/map` | All listings as colour-coded markers with sidebar |
| Nearby Places | `/nearby` | OSM-powered real-world salon/shop finder |
| Dashboard | `/dashboard` | My listings, saved places, reviews (tabbed) |
| Chat | `/chat/:id` | Real-time messaging with Socket.io |
| Booking | `/listings/:id/book` | Calendar, date picker, Razorpay payment |

### Key Frontend Libraries

| Library | Purpose |
|---|---|
| Leaflet.js | Interactive maps with custom SVG markers |
| Socket.io client | Real-time chat |
| Bootstrap 5 | Responsive grid and components |
| Custom CSS (raahi.css) | Brand system — Poppins + Inter fonts, #FF6B35 orange |

---

## 8. Backend Description

**Technology:** Node.js + Express.js v5

### MVC Pattern

```
routes/          → URL routing
controllers/     → Business logic
models/          → MongoDB schemas
middleware.js    → Auth, validation, ownership checks
utils/           → Error handling, async wrapper
```

### Key Backend Features

| Feature | Technology | Purpose |
|---|---|---|
| Authentication | Passport.js (local strategy) | Hashed passwords, session management |
| Geocoding | Nominatim API | Converts location text → coordinates |
| Rate Limiting | express-rate-limit | 10 auth attempts per 15 minutes |
| Pagination | mongoose-paginate-v2 | 12 items per page |
| File Uploads | Multer → Cloudinary | Image storage |
| Real-Time Chat | Socket.io WebSocket | Instant messaging |
| Payments | Razorpay + HMAC-SHA256 | Secure booking payments |
| Nearby Places | Overpass API (OSM) | Real-world shops/salons near user |

---

## 9. Database Schema & Description

### 1. Listing Schema

```javascript
{
  title: String,            // "Cozy Homestay in Manali"
  description: String,
  image: { url, filename }, // Cloudinary URL
  price: Number,            // ₹1800
  location: String,         // "Manali"
  country: String,          // "India"
  category: String,         // enum: ['stay', 'food']
  placeType: String,        // "homestay", "cafe"
  openingHours: String,
  priceRange: String,       // enum: ['budget','mid-range','luxury','free']
  amenities: [String],      // ["WiFi", "Parking", "AC"]
  phone: String,
  isVerified: Boolean,
  averageRating: Number,    // auto-calculated from reviews
  views: Number,            // incremented on each visit
  geometry: {               // GeoJSON for $nearSphere queries
    type: "Point",
    coordinates: [lng, lat]
  },
  review: [ObjectId],       // references Review collection
  owner: ObjectId,          // references User collection
  createdAt, updatedAt      // timestamps
}
```

### 2. User Schema

```javascript
{
  username: String,
  email: String,
  hash: String,             // bcrypt password hash (passport-local-mongoose)
  salt: String,
  savedListings: [ObjectId] // wishlist — references Listing
}
```

### 3. Review Schema

```javascript
{
  comment: String,
  rating: Number,           // 1–5
  author: ObjectId,         // references User
  listing: ObjectId,        // references Listing
  helpfulVotes: Number,
  helpfulBy: [ObjectId],    // users who voted helpful
  createdAt: Date
}
```

### 4. Booking Schema

```javascript
{
  listing: ObjectId,
  user: ObjectId,
  checkIn: Date,
  checkOut: Date,
  nights: Number,
  totalAmount: Number,
  status: String,           // 'pending' | 'confirmed' | 'cancelled'
  paymentStatus: String,    // 'unpaid' | 'paid'
  razorpayOrderId: String,
  razorpayPaymentId: String,
  razorpaySignature: String
}
```

### 5. Conversation Schema

```javascript
{
  listing: ObjectId,
  experience: ObjectId,
  participants: [ObjectId], // [guestId, hostId]
  messages: [{
    sender: ObjectId,
    text: String,
    read: Boolean,
    createdAt: Date
  }],
  lastMessage: Date
}
```

### 6. Experience Schema

```javascript
{
  title: String,
  description: String,
  image: { url, filename },
  price: Number,
  duration: String,         // "3 hours"
  meetingPoint: String,
  includes: [String],       // ["Guide", "Lunch", "Transport"]
  maxGuests: Number,
  language: [String],
  location: String,
  geometry: GeoJSON,
  guide: ObjectId,          // references User
  guidePhone: String,
  averageRating: Number,
  isVerified: Boolean
}
```

### 7. Post Schema

```javascript
{
  caption: String,
  images: [{ url, filename }],
  location: String,         // free-text location tag
  author: ObjectId,
  likes: [ObjectId],        // users who liked
  comments: [{
    text: String,
    author: ObjectId,
    createdAt: Date
  }]
}
```

### MongoDB Indexes

```javascript
// 2dsphere index for geospatial queries
listingSchema.index({ geometry: '2dsphere' });
experienceSchema.index({ geometry: '2dsphere' });

// Text index for full-text search
listingSchema.index({ title: 'text', description: 'text', location: 'text' });
```

---

## 10. MongoDB Operations in Raaही

| Operation | MongoDB Query | Where Used |
|---|---|---|
| **Create** | `insertOne()` | New listing, review, booking, post |
| **Read** | `find()`, `findById()` | Browse listings, view details |
| **Update** | `findByIdAndUpdate()` | Edit listing, update booking status |
| **Delete** | `findByIdAndDelete()` | Remove listing, delete review |
| **Geo Query** | `$nearSphere` + `2dsphere` | Nearby places within 5km |
| **Array Push** | `$push` | Add review to listing |
| **Array Pull** | `$pull` | Remove from wishlist |
| **Increment** | `$inc` | View counter per listing |
| **Populate** | `.populate()` | Reviews → Authors, Listings → Owners |
| **Paginate** | `.paginate()` | 12 listings per page |
| **Cascade Delete** | Post-hook middleware | Delete reviews when listing deleted |
| **Aggregation** | `reduce()` on populated docs | Calculate averageRating |

### Example: Geospatial Query

```javascript
// Find listings within 5km of a given location
const nearbyPlaces = await Listing.find({
  _id: { $ne: listing._id },
  geometry: {
    $nearSphere: {
      $geometry: {
        type: 'Point',
        coordinates: [lng, lat]
      },
      $maxDistance: 5000  // 5km in metres
    }
  }
}).limit(6);
```

### Example: Cascade Delete via Mongoose Middleware

```javascript
// Automatically delete all reviews when a listing is deleted
listingSchema.post("findOneAndDelete", async (listing) => {
  if (listing) {
    await Review.deleteMany({ _id: { $in: listing.review } });
  }
});
```

### Example: Atomic Array Operations

```javascript
// Add review ID to listing's array AND update average rating
await Listing.findByIdAndUpdate(id, { $push: { review: newReview._id } });
await Listing.findByIdAndUpdate(id, { $inc: { views: 1 } });
```

---

## 11. Advantages of MongoDB

1. **Schema Flexibility** — Added 8 new fields (category, views, isVerified, geometry, etc.) during development without any ALTER TABLE or migration scripts.

2. **Native Geospatial Support** — `$nearSphere` with `2dsphere` index finds listings within 5km in milliseconds. This would require PostGIS in SQL or ElasticSearch in other NoSQL databases.

3. **Document Embedding** — A listing's image, geometry, and amenities are stored in one document — no JOINs needed for basic reads.

4. **Atomic Array Operations** — `$push`, `$pull`, `$inc` modify nested arrays atomically in a single query, ensuring data consistency.

5. **Mongoose Middleware** — Post-hook cascade deletes reviews automatically when a listing is deleted, maintaining referential integrity without foreign key constraints.

6. **Horizontal Scalability** — MongoDB Atlas auto-shards data across nodes; the same application code works for 100 or 1 million listings.

7. **Rich Query Language** — Regex search, geo queries, array operators, and text search are all available in one system without additional services.

8. **Free Cloud Hosting** — MongoDB Atlas free tier provides 512MB storage, replication, and monitoring at no cost.

9. **JSON-Native** — Data flows naturally from MongoDB → Node.js → EJS without transformation or serialization overhead.

10. **Active Ecosystem** — Mongoose ODM, paginate plugins, and extensive documentation make development faster.

---

## 12. Limitations of MongoDB

1. **No True JOINs** — `populate()` executes multiple queries (N+1 problem). For complex relational queries, SQL is more efficient.

2. **Memory Usage** — MongoDB uses memory-mapped files and can consume significant RAM for large datasets.

3. **No ACID by Default** — Multi-document transactions were added in v4.0 but add overhead. Single-document operations are atomic.

4. **Duplication Risk** — Embedding data (like user info in reviews) can lead to inconsistency if not managed carefully.

5. **Aggregation Complexity** — Complex aggregation pipelines are harder to write and debug than SQL `GROUP BY` statements.

6. **Storage Overhead** — BSON format stores field names in every document, increasing storage compared to columnar databases.

7. **Weak Referential Integrity** — No foreign key constraints; orphaned references are possible (e.g., a review pointing to a deleted listing).

8. **Learning Curve** — Aggregation pipeline, geospatial queries, and schema design patterns require significant learning investment.

---

## 13. Conclusion

Raaही demonstrates that **MongoDB is the optimal NoSQL database for a travel companion application** for the following reasons:

**1. The data model matches naturally**  
Travel listings are document-shaped with nested objects (images, coordinates, amenities) that map directly to MongoDB documents. No schema transformation is needed.

**2. Schema evolution is painless**  
During development, 8+ new fields were added to the Listing schema without a single migration script or application downtime.

**3. Geospatial is built-in**  
The "Nearby Places" feature — finding listings within 5km — uses MongoDB's native `$nearSphere` operator. This feature would require additional services in every other NoSQL option evaluated.

**4. One database handles everything**  
User authentication, listings, reviews, bookings, real-time chat, and travel stories — all managed by MongoDB. No Redis for sessions, no ElasticSearch for search, no separate geo service.

**5. The comparison is decisive**  
Redis cannot query documents, Cassandra cannot handle ad-hoc filters, DynamoDB has no geo support, and Neo4j adds unnecessary complexity. MongoDB is the only NoSQL database that satisfies all of Raaही's requirements natively.

> **Final Statement:**  
> *Raaही proves that MongoDB's document model, geospatial capabilities, and flexible schema are not just theoretical advantages — they directly enable real features that users experience: finding nearby restaurants, searching by location, booking stays, and chatting with hosts. This is MongoDB working in a real-life application.*

---

## 14. Future Scope

1. **AI-Powered Recommendations** — Use MongoDB Atlas Vector Search to recommend listings based on user preferences and travel history.

2. **MongoDB Atlas Search** — Replace regex search with full-text Lucene-based search for better relevance and ranking.

3. **Change Streams** — Use MongoDB Change Streams for real-time notifications (new booking, new message, new review).

4. **Time-Series Collections** — Track listing view trends over time using MongoDB's native time-series collections.

5. **Multi-Region Deployment** — MongoDB Atlas global clusters for low-latency access across different regions of India.

6. **Analytics Dashboard** — MongoDB Aggregation Pipeline for host analytics (views, bookings, revenue trends).

7. **Mobile Application** — React Native frontend with the same MongoDB backend via REST API.

---

## 15. References

1. MongoDB Documentation — https://www.mongodb.com/docs/
2. Mongoose ODM Documentation — https://mongoosejs.com/docs/
3. MongoDB Atlas — https://www.mongodb.com/atlas
4. Leaflet.js Documentation — https://leafletjs.com/
5. OpenStreetMap Nominatim — https://nominatim.org/
6. Overpass API — https://overpass-api.de/
7. Razorpay Documentation — https://razorpay.com/docs/
8. Socket.io Documentation — https://socket.io/docs/
9. Express.js Documentation — https://expressjs.com/
10. Passport.js Documentation — https://www.passportjs.org/
11. Bootstrap 5 Documentation — https://getbootstrap.com/docs/5.3/
12. Cloudinary Documentation — https://cloudinary.com/documentation

---

*Report prepared for NoSQL Database Systems subject.*  
*Application: Raaही — Your Travel Companion*  
*Author: Shaili Vishwakarma*
