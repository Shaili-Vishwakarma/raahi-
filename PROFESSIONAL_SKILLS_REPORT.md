# Raaही — Your Travel Companion
## A Cloud-Native Full-Stack Web Application

**Subject:** Professional Skills — Cloud Computing & DevOps  
**Author:** Shaili Vishwakarma  
**Tech Stack:** Node.js · Express.js · MongoDB Atlas · Docker · AWS Elastic Beanstalk

---

## Table of Contents

1. [Abstract](#1-abstract)
2. [Overview of Project](#2-overview-of-project)
3. [Introduction](#3-introduction)
4. [Objectives and Scope](#4-objectives-and-scope)
5. [Technologies Used](#5-technologies-used)
6. [AWS and Docker Implementation](#6-aws-and-docker-implementation)
7. [Working of the System](#7-working-of-the-system)
8. [Conclusion](#8-conclusion)
9. [References](#9-references)

---

## 1. Abstract

Raaही is a cloud-native, full-stack travel companion web application that demonstrates modern cloud computing practices, Docker containerization, and AWS deployment. The platform serves Indian travellers by consolidating stays, food, tour experiences, travel stories, and real-time host communication into one unified application.

The project implements a complete DevOps workflow: local development with MongoDB Atlas cloud database, Docker containerization for consistent deployment, and production hosting on AWS Elastic Beanstalk with automated scaling. Real-world challenges addressed include secure payment processing (Razorpay), real-time chat (Socket.io), geospatial queries for location-based recommendations, and multi-user authentication.

This report documents the architecture, cloud services integration, Docker strategy, AWS deployment, and professional skills demonstrated through building a production-ready application.

---

## 2. Overview of Project

Raaही (meaning "traveller" in Hindi) is a unified travel platform for the Indian market. Unlike fragmented solutions requiring multiple apps, Raaही provides:

- **Stays** — Hotels, homestays, hostels across India
- **Food** — Restaurants, cafes, dhabas, street food
- **Experiences** — Book local tour guides (Dharavi tours, heritage walks, food trails)
- **Travel Stories** — Community photo sharing by real travellers
- **Nearby Places** — Real-time discovery of salons, shops, stores via OpenStreetMap
- **Real-Time Chat** — Direct messaging between guests and hosts/guides
- **Secure Bookings** — Calendar-based booking with Razorpay payment

### Project Scale

| Metric | Value |
|---|---|
| Listings | 69 (stays + food) |
| Tour experiences | 10 |
| Travel stories | 12 |
| Cities covered | 20+ |
| API endpoints | 30+ |
| Database collections | 7 |
| Registered users | 20+ |

---

## 3. Introduction

### Background

The Indian travel industry is fragmented — travellers need separate apps for accommodation (Airbnb, OYO), food (Zomato), tours (TripAdvisor), and local services. This creates friction in travel planning and a disjointed user experience.

### Problem Statement

**For Travellers:** Need 4-5 different apps to plan a trip. No single source for authentic local experiences. Difficulty communicating directly with service providers.

**For Hosts/Guides:** High commission fees on existing platforms (15-20%). Limited control over listings. No direct guest communication.

### Solution

Raaही provides a unified, zero-commission platform where hosts list freely, guides offer experiences directly, travellers discover authentic places, and everyone communicates via built-in chat with secure payments.

### Professional Skills Demonstrated

| Skill | Implementation |
|---|---|
| Cloud Computing | MongoDB Atlas, AWS Elastic Beanstalk |
| Containerization | Docker, Docker Compose |
| DevOps | CI/CD readiness, environment management |
| Full-Stack Development | Node.js, Express, MongoDB, EJS |
| API Integration | Razorpay, Nominatim, Overpass API |
| Real-Time Systems | Socket.io WebSocket |
| Security | Helmet.js, rate limiting, HMAC verification |
| Version Control | Git with structured commits |

---

## 4. Objectives and Scope

### Primary Objectives

1. Build a production-ready web application demonstrating cloud-native development
2. Implement Docker containerization for consistent cross-environment deployment
3. Deploy on AWS Elastic Beanstalk with automated scaling and monitoring
4. Integrate MongoDB Atlas for high-availability cloud database
5. Demonstrate a complete DevOps workflow from local development to cloud production

### Secondary Objectives

1. Implement secure payment processing with Razorpay
2. Build real-time features using Socket.io
3. Integrate third-party APIs (geocoding, maps, nearby places)
4. Implement responsive, mobile-first UI/UX
5. Follow MVC architecture and clean code principles

### Scope

**In Scope:**
- User authentication and authorization
- CRUD for listings, experiences, and posts
- Booking system with payment gateway
- Real-time chat
- Geospatial queries for nearby recommendations
- Review and rating system
- Docker containerization
- AWS Elastic Beanstalk deployment
- MongoDB Atlas cloud database

**Out of Scope (Future):**
- Mobile application
- AI-powered recommendations
- Email/SMS notifications
- Admin moderation panel
- Social media OAuth login

---

## 5. Technologies Used

### Frontend

| Technology | Version | Purpose |
|---|---|---|
| EJS | v3.1.10 | Server-side templating |
| Bootstrap 5 | v5.3.8 | Responsive CSS framework |
| Leaflet.js | v1.9.4 | Interactive maps |
| Socket.io Client | v4.x | Real-time WebSocket client |
| Font Awesome | v7.0.1 | Icons |
| Google Fonts | — | Poppins + Inter |
| Custom CSS | — | Raaही brand system |

### Backend

| Technology | Version | Purpose |
|---|---|---|
| Node.js | v20.19.6 | JavaScript runtime |
| Express.js | v5.2.1 | Web framework |
| Mongoose | v9.1.2 | MongoDB ODM |
| Passport.js | v0.7.0 | Authentication |
| Socket.io | v4.x | Real-time WebSocket server |
| Multer | v2.0.2 | File uploads |
| Joi | v18.0.2 | Schema validation |
| Helmet.js | v8.x | Security headers |
| express-rate-limit | v7.x | Rate limiting |
| dotenv | v17.2.3 | Environment management |

### Cloud Services

| Service | Provider | Purpose |
|---|---|---|
| MongoDB Atlas | MongoDB Inc. | Cloud NoSQL database with replication |
| Cloudinary | Cloudinary | Cloud image storage and CDN |
| Razorpay | Razorpay | Payment gateway |
| OpenStreetMap | OSM Foundation | Free map tiles |
| Nominatim API | OSM | Free geocoding |
| Overpass API | OSM | Real-world nearby places |

### Deployment & DevOps

| Tool | Purpose |
|---|---|
| Docker | Containerization |
| Docker Compose | Local multi-container orchestration |
| AWS Elastic Beanstalk | PaaS deployment with auto-scaling |
| AWS EC2 | Virtual servers (managed by Beanstalk) |
| AWS Elastic Load Balancer | Traffic distribution (managed by Beanstalk) |
| Git & GitHub | Version control |

---

## 6. AWS and Docker Implementation

### 6.1 Docker Implementation

#### Why Docker?

Docker solves the "it works on my machine" problem by packaging the application and all dependencies into a container that runs identically everywhere — developer's laptop, staging server, or AWS production.

**Benefits for Raaही:**
- **Consistency** — Same Node.js version and packages across all environments
- **Isolation** — Application runs in its own container
- **Portability** — Same image runs on Windows, Mac, Linux, or AWS
- **Reproducibility** — Dockerfile is the single source of truth for the runtime

#### Dockerfile

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --legacy-peer-deps --omit=dev
COPY . .
EXPOSE 3000
CMD ["node", "app.js"]
```

**Layer explanation:**

| Layer | Command | Purpose |
|---|---|---|
| 1 | `FROM node:20-alpine` | Lightweight Linux with Node.js 20 |
| 2 | `WORKDIR /app` | All commands run in /app |
| 3 | `COPY package*.json ./` | Copy package files first for caching |
| 4 | `RUN npm install` | Install dependencies (cached if package.json unchanged) |
| 5 | `COPY . .` | Copy application code |
| 6 | `EXPOSE 3000` | Document the port |
| 7 | `CMD ["node", "app.js"]` | Start command |

#### Docker Compose (Local Development)

```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - SESSION_SECRET=${SESSION_SECRET}
      - ATLASDB_URL=${ATLASDB_URL}
    restart: unless-stopped
```

**Usage:** `docker-compose up` starts the entire application stack with one command.

#### Docker Image Stats

| Metric | Value |
|---|---|
| Base image | node:20-alpine |
| Final image size | 314 MB |
| Build time | ~60 seconds |
| Container startup | ~2 seconds |

#### Docker Commands

```bash
# Build image
docker build -t raahi:latest .

# Run container
docker run --env-file .env -p 3000:3000 raahi:latest

# Using Docker Compose
docker-compose up

# Stop
docker-compose down
```

---

### 6.2 AWS Elastic Beanstalk Implementation

#### Why Elastic Beanstalk?

Elastic Beanstalk is AWS's Platform-as-a-Service (PaaS) that automates infrastructure management. Instead of manually configuring EC2 instances, load balancers, and auto-scaling groups, Beanstalk handles all of this automatically.

**What Beanstalk does for Raaही:**

1. **Automated Deployment** — Takes Docker image, provisions EC2, configures load balancer
2. **Auto-Scaling** — Adds/removes EC2 instances based on traffic
3. **Health Monitoring** — Restarts app if it crashes
4. **Zero-Downtime Deployments** — Rolling updates keep app running during deployment
5. **Secure Config** — Environment variables stored securely, not in code

#### AWS Architecture

```
Internet
    ↓
AWS Elastic Load Balancer
    ↓
AWS Elastic Beanstalk Environment
    ↓
AWS EC2 Instance (Docker Container: raahi:latest)
    ↓
MongoDB Atlas (external cloud database)
```

#### Elastic Beanstalk Configuration

```yaml
# .ebextensions/nodecommand.config
option_settings:
  aws:elasticbeanstalk:container:nodejs:
    NodeCommand: "node app.js"
  aws:elasticbeanstalk:application:environment:
    NODE_ENV: production
    PORT: 8080
```

#### Deployment Commands

```bash
# Install EB CLI
pip install awsebcli

# Configure AWS credentials
aws configure

# Initialize Beanstalk application
eb init raahi --platform docker --region ap-south-1

# Create production environment
eb create raahi-prod --instance-type t2.micro

# Set environment variables
eb setenv SESSION_SECRET=xxx ATLASDB_URL=xxx CLOUD_NAME=xxx

# Deploy
eb deploy

# Open live URL
eb open
```

#### Deployment Workflow

```
Developer runs: eb deploy
        ↓
EB CLI zips application code
        ↓
Uploads zip to S3
        ↓
Beanstalk pulls zip on EC2
        ↓
Builds Docker image on EC2
        ↓
Runs Docker container
        ↓
Health check passes (GET /)
        ↓
Load balancer routes traffic to new version
        ↓
Old version terminated
```

---

### 6.3 MongoDB Atlas (Cloud Database)

**Why Atlas instead of self-hosted MongoDB:**

| Feature | Self-Hosted | MongoDB Atlas |
|---|---|---|
| Backups | Manual | Automatic daily |
| Replication | Manual setup | 3-node replica set included |
| Monitoring | Manual | Built-in dashboard |
| Scaling | Manual | One-click |
| Security | Manual | Encryption at rest + in transit |
| Cost | Server cost | Free tier (512MB) |

**Connection from AWS EC2:**

```javascript
// app.js
mongoose.connect(process.env.ATLASDB_URL);
// EC2 → Internet → MongoDB Atlas (encrypted TLS)
```

Atlas is intentionally separate from AWS — this decouples the database from application infrastructure, allowing cloud provider flexibility.

---

## 7. Working of the System

### System Architecture Diagram

```
┌─────────────────────────────────────────────────────────┐
│                    USER (Browser)                        │
│  EJS + Bootstrap 5 + Leaflet.js + Socket.io Client      │
└──────────────────────┬──────────────────────────────────┘
                       │ HTTPS
┌──────────────────────▼──────────────────────────────────┐
│           AWS ELASTIC LOAD BALANCER                      │
└──────────────────────┬──────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────┐
│        AWS EC2 — Docker Container (raahi:latest)         │
│                                                          │
│  Express.js Server + Socket.io                          │
│  Routes → Middleware → Controllers → Models             │
│                                                          │
│  Passport.js · Joi · Helmet · Rate Limiter              │
└──────────────────────┬──────────────────────────────────┘
                       │
        ┌──────────────┼──────────────┐
        ↓              ↓              ↓
  MongoDB Atlas    Cloudinary     Razorpay
  (Database)       (Images)       (Payments)
```

### Key Workflows

#### 1. User Authentication

```
POST /signup
→ Joi validates input
→ passport-local-mongoose hashes password
→ User saved to MongoDB Atlas
→ Session created
→ Redirect to /listings
```

#### 2. Listing Discovery

```
GET /listings?category=food&search=mumbai
→ MongoDB query: { category: 'food', title: /mumbai/i }
→ mongoose-paginate-v2: 12 results per page
→ EJS renders listing cards
→ Leaflet.js renders map markers
```

#### 3. Booking Flow

```
User selects dates → POST /listings/:id/book/order
→ Razorpay creates order (amount in paise)
→ Booking saved (status: pending)
→ Razorpay popup opens in browser
→ User pays
→ POST /listings/:id/book/verify
→ HMAC-SHA256 signature verified
→ Booking updated (status: confirmed)
→ Redirect to /bookings
```

#### 4. Real-Time Chat

```
User clicks "Message Host"
→ Conversation created in MongoDB
→ Socket.io client connects
→ Client joins room (conversation ID)
→ Message sent → saved to MongoDB
→ Broadcast to all room participants
→ Instant delivery to recipient
```

#### 5. Geospatial Nearby Places

```
User views listing in Mumbai [72.87, 19.07]
→ MongoDB $nearSphere query
→ 2dsphere index used
→ Returns listings within 5km
→ Sorted by distance (nearest first)
→ Displayed in horizontal scroll
```

### MVC Architecture

```
routes/          → URL routing and middleware chain
controllers/     → Business logic
models/          → MongoDB schemas and database operations
views/           → EJS templates (HTML generation)
middleware.js    → Auth checks, validation, ownership
utils/           → Error handling, async wrapper
```

---

## 8. Conclusion

Raaही successfully demonstrates the integration of modern cloud computing practices, containerization, and full-stack development in a real-world application context.

### Key Achievements

**Cloud Computing:**
- MongoDB Atlas provides a production-grade, highly available database with automatic backups and replication — eliminating the need to manage database infrastructure
- AWS Elastic Beanstalk automates deployment, scaling, and monitoring — reducing operational overhead to a single `eb deploy` command

**Docker Containerization:**
- The application is fully containerized with a 314MB Docker image
- Docker ensures identical behaviour across development, testing, and production environments
- Docker Compose enables one-command local development setup

**Application Features:**
- 30+ API endpoints serving 7 MongoDB collections
- Real-time chat using WebSocket (Socket.io)
- Secure payment processing with cryptographic signature verification
- Geospatial queries for location-based recommendations
- Responsive design working across mobile, tablet, and desktop

**Professional Practices:**
- Environment-based configuration (`.env`, `.env.example`)
- Security headers via Helmet.js
- Rate limiting on authentication routes
- Structured Git commits with meaningful messages
- Comprehensive documentation (README, REPORT)

### Learning Outcomes

This project provided hands-on experience with:
1. Cloud database management (MongoDB Atlas)
2. Docker containerization and image optimization
3. AWS PaaS deployment (Elastic Beanstalk)
4. DevOps workflow from development to production
5. Third-party API integration (Razorpay, OpenStreetMap, Cloudinary)
6. Real-time application development (Socket.io)
7. Security best practices for web applications

### Future Enhancements

1. **AWS S3** — Replace Cloudinary with S3 for image storage (native AWS integration)
2. **AWS CloudWatch** — Advanced monitoring and alerting
3. **CI/CD Pipeline** — GitHub Actions for automated testing and deployment
4. **Mobile App** — React Native frontend using the same backend
5. **AI Recommendations** — MongoDB Atlas Vector Search for personalized suggestions

---

## 9. References

1. Docker Documentation — https://docs.docker.com/
2. AWS Elastic Beanstalk Documentation — https://docs.aws.amazon.com/elasticbeanstalk/
3. AWS EC2 Documentation — https://docs.aws.amazon.com/ec2/
4. MongoDB Atlas Documentation — https://www.mongodb.com/docs/atlas/
5. Node.js Documentation — https://nodejs.org/docs/
6. Express.js Documentation — https://expressjs.com/
7. Socket.io Documentation — https://socket.io/docs/
8. Passport.js Documentation — https://www.passportjs.org/
9. Razorpay Documentation — https://razorpay.com/docs/
10. Leaflet.js Documentation — https://leafletjs.com/
11. Bootstrap 5 Documentation — https://getbootstrap.com/docs/5.3/
12. Helmet.js Documentation — https://helmetjs.github.io/
13. Cloudinary Documentation — https://cloudinary.com/documentation
14. OpenStreetMap Nominatim — https://nominatim.org/
15. Overpass API — https://overpass-api.de/

---

*Report prepared for Professional Skills subject.*  
*Application: Raaही — Your Travel Companion*  
*Author: Shaili Vishwakarma*  
*GitHub: https://github.com/Shaili-Vishwakarma/Raahi---your-travel-companion*
