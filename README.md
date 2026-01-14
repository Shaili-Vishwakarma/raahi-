# 🏠 Airbnb Clone - Full Stack Web Application

A feature-rich Airbnb clone built with Node.js, Express, MongoDB, and EJS. This application allows users to list properties, browse listings, leave reviews, and interact with an interactive map interface.

![Node.js](https://img.shields.io/badge/Node.js-20.19.6-green)
![Express](https://img.shields.io/badge/Express-5.2.1-blue)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-brightgreen)
![License](https://img.shields.io/badge/License-ISC-yellow)

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Running the Application](#running-the-application)
- [Project Structure](#project-structure)
- [API Routes](#api-routes)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

### User Features
- 🔐 **User Authentication** - Secure signup/login with Passport.js
- 🏡 **Property Listings** - Create, read, update, and delete property listings
- 📸 **Image Upload** - Upload property images via Cloudinary
- ⭐ **Reviews & Ratings** - Leave reviews and ratings for properties
- 🗺️ **Interactive Maps** - View property locations on OpenStreetMap with Leaflet.js
- 🔍 **Search & Filter** - Filter listings by categories (Trending, Rooms, Mountains, etc.)
- 📱 **Responsive Design** - Mobile-first design with Bootstrap 5
- 💰 **Price Display** - Toggle to show prices with/without taxes
- 🔒 **Authorization** - Only owners can edit/delete their listings

### Technical Features
- ✅ **Form Validation** - Client and server-side validation with Joi
- 🛡️ **Error Handling** - Comprehensive error handling middleware
- 🍪 **Session Management** - Express sessions with MongoDB store
- 🔄 **Flash Messages** - User feedback with connect-flash
- 🎨 **Template Engine** - EJS with ejs-mate for layouts
- 🌍 **Geocoding** - Automatic location geocoding with Nominatim API

## 🛠️ Tech Stack

### Backend
- **Node.js** (v20.19.6) - JavaScript runtime
- **Express.js** (v5.2.1) - Web application framework
- **MongoDB** - NoSQL database (MongoDB Atlas)
- **Mongoose** (v9.1.2) - MongoDB object modeling

### Frontend
- **EJS** (v3.1.10) - Template engine
- **Bootstrap 5** - CSS framework
- **Leaflet.js** (v1.9.4) - Interactive maps
- **Font Awesome** - Icons

### Authentication & Security
- **Passport.js** - Authentication middleware
- **Passport-Local** - Local authentication strategy
- **Passport-Local-Mongoose** - Mongoose plugin for Passport

### File Upload & Storage
- **Multer** (v2.0.2) - File upload middleware
- **Cloudinary** - Cloud-based image storage
- **Multer-Storage-Cloudinary** - Cloudinary storage for Multer

### Validation & Utilities
- **Joi** (v18.0.2) - Schema validation
- **dotenv** (v17.2.3) - Environment variable management
- **Method-Override** - HTTP method override
- **Connect-Flash** - Flash messages

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v20.19.6 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **MongoDB Atlas Account** - [Sign up](https://www.mongodb.com/cloud/atlas)
- **Cloudinary Account** - [Sign up](https://cloudinary.com/)
- **Git** - [Download](https://git-scm.com/)

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/airbnb-clone.git
cd airbnb-clone
```

### 2. Install Dependencies

```bash
npm install --legacy-peer-deps
```

**Note:** Use `--legacy-peer-deps` flag due to dependency conflicts between Cloudinary versions.

### 3. Set Up Environment Variables

Create a `.env` file in the root directory:

```bash
touch .env
```

Add the following variables (see [Environment Variables](#environment-variables) section):

```env
SESSION_SECRET=your_session_secret_here
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
ATLASDB_URL=your_mongodb_atlas_connection_string
```

### 4. Initialize Database (Optional)

To populate the database with sample data:

```bash
node init/index.js
```

## 🔐 Environment Variables

Create a `.env` file with the following variables:

| Variable | Description | Example |
|----------|-------------|---------|
| `SESSION_SECRET` | Secret key for session encryption | `mySecretKey123` |
| `CLOUD_NAME` | Cloudinary cloud name | `your_cloud_name` |
| `CLOUD_API_KEY` | Cloudinary API key | `123456789012345` |
| `CLOUD_API_SECRET` | Cloudinary API secret | `abcdefghijklmnopqrstuvwxyz` |
| `ATLASDB_URL` | MongoDB Atlas connection string | `mongodb+srv://user:pass@cluster.mongodb.net/` |

### Getting Your Credentials

#### MongoDB Atlas
1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Click "Connect" → "Connect your application"
4. Copy the connection string
5. Replace `<password>` with your database user password

#### Cloudinary
1. Create account at [Cloudinary](https://cloudinary.com/)
2. Go to Dashboard
3. Copy Cloud Name, API Key, and API Secret

## 🏃 Running the Application

### Development Mode

```bash
node app.js
```

Or with nodemon (auto-restart on changes):

```bash
npm install -g nodemon
nodemon app.js
```

The application will start on `http://localhost:3000`

### Production Mode

Set `NODE_ENV` to production:

```bash
NODE_ENV=production node app.js
```

## 📁 Project Structure

```
airbnb-clone/
├── controllers/          # Route controllers
│   ├── listing.js       # Listing CRUD operations
│   ├── review.js        # Review operations
│   └── user.js          # User authentication
├── models/              # Mongoose models
│   ├── listing.js       # Listing schema
│   ├── review.js        # Review schema
│   └── user.js          # User schema
├── routes/              # Express routes
│   ├── listing.js       # Listing routes
│   ├── review.js        # Review routes
│   └── user.js          # User routes
├── views/               # EJS templates
│   ├── includes/        # Reusable components
│   │   ├── navbar.ejs
│   │   ├── footer.ejs
│   │   └── flash.ejs
│   ├── layouts/         # Layout templates
│   │   └── boilerplate.ejs
│   ├── listings/        # Listing views
│   │   ├── index.ejs
│   │   ├── show.ejs
│   │   ├── new.ejs
│   │   ├── edit.ejs
│   │   └── error.ejs
│   └── users/           # User views
│       ├── signup.ejs
│       └── login.ejs
├── public/              # Static files
│   ├── css/
│   │   ├── style.css
│   │   └── rating.css
│   └── js/
│       ├── script.js
│       └── map.js
├── utils/               # Utility functions
│   ├── ExpressError.js  # Custom error class
│   └── wrapAsync.js     # Async error wrapper
├── init/                # Database initialization
│   ├── data.js          # Sample data
│   └── index.js         # Seed script
├── .env                 # Environment variables
├── .gitignore          # Git ignore file
├── app.js              # Main application file
├── cloudConfig.js      # Cloudinary configuration
├── middleware.js       # Custom middleware
├── schema.js           # Joi validation schemas
└── package.json        # Project dependencies
```

## 🛣️ API Routes

### Listings Routes

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/listings` | Get all listings | No |
| GET | `/listings/new` | Show create listing form | Yes |
| POST | `/listings` | Create new listing | Yes |
| GET | `/listings/:id` | Show specific listing | No |
| GET | `/listings/:id/edit` | Show edit form | Yes (Owner) |
| PUT | `/listings/:id` | Update listing | Yes (Owner) |
| DELETE | `/listings/:id` | Delete listing | Yes (Owner) |

### Review Routes

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/listings/:id/reviews` | Create review | Yes |
| DELETE | `/listings/:id/reviews/:reviewId` | Delete review | Yes (Author) |

### User Routes

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/signup` | Show signup form | No |
| POST | `/signup` | Register new user | No |
| GET | `/login` | Show login form | No |
| POST | `/login` | Login user | No |
| GET | `/logout` | Logout user | Yes |

## 🎨 Features in Detail

### 1. User Authentication
- Secure password hashing with Passport-Local-Mongoose
- Session-based authentication
- Protected routes for authenticated users
- Flash messages for user feedback

### 2. Property Listings
- Full CRUD operations
- Image upload to Cloudinary
- Automatic image optimization (width: 250px, blur effect for thumbnails)
- Owner-only edit/delete permissions

### 3. Reviews & Ratings
- Star rating system (1-5 stars)
- Comment functionality
- Author attribution
- Delete own reviews

### 4. Interactive Maps
- OpenStreetMap integration with Leaflet.js
- Automatic geocoding with Nominatim API
- Location markers with popups
- Real-time location preview on edit forms
- Responsive map design

### 5. Search & Filters
- Category-based filtering (Trending, Rooms, Mountains, Castles, etc.)
- Horizontal scrollable filter bar on mobile
- Tax toggle (show/hide GST)

### 6. Responsive Design
- Mobile-first approach
- 1 column on mobile (< 768px)
- 2 columns on tablets (768px - 991px)
- 3 columns on desktop (992px+)
- Touch-friendly interface

## 🔧 Configuration

### Cloudinary Setup

Edit `cloudConfig.js` to configure Cloudinary:

```javascript
const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET
});

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'airbnb_uploads',
    allowed_formats: ['jpg', 'jpeg', 'png', 'webp']
  }
});

module.exports = { cloudinary, storage };
```

### Session Configuration

Sessions are configured in `app.js`:

```javascript
const sessionOptions = {
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: true,
  cookie: {
    expires: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true
  }
};
```

## 🐛 Troubleshooting

### Common Issues

#### 1. Dependency Conflicts

If you encounter dependency errors during installation:

```bash
npm install --legacy-peer-deps
```

#### 2. MongoDB Connection Error

- Verify your MongoDB Atlas connection string
- Check if your IP address is whitelisted in MongoDB Atlas
- Ensure database user has proper permissions

#### 3. Cloudinary Upload Fails

- Verify Cloudinary credentials in `.env`
- Check file size limits (default: 10MB)
- Ensure allowed formats are correct

#### 4. Maps Not Loading

- Check browser console for JavaScript errors
- Verify Leaflet.js CDN links in `boilerplate.ejs`
- Ensure coordinates are being geocoded properly

#### 5. Session Issues

- Clear browser cookies
- Verify `SESSION_SECRET` is set in `.env`
- Check MongoDB connection for session storage

## 📝 Development Notes

### Adding New Features

1. **Create Model** - Define schema in `models/`
2. **Create Routes** - Add routes in `routes/`
3. **Create Controller** - Add logic in `controllers/`
4. **Create Views** - Add EJS templates in `views/`
5. **Add Middleware** - Add validation/auth in `middleware.js`

### Code Style

- Use ES6+ features
- Follow MVC pattern
- Use async/await for asynchronous operations
- Implement proper error handling
- Add comments for complex logic

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👤 Author

**Shaili**

## 🙏 Acknowledgments

- [Express.js](https://expressjs.com/) - Web framework
- [MongoDB](https://www.mongodb.com/) - Database
- [Cloudinary](https://cloudinary.com/) - Image hosting
- [Leaflet.js](https://leafletjs.com/) - Interactive maps
- [OpenStreetMap](https://www.openstreetmap.org/) - Map tiles
- [Nominatim](https://nominatim.org/) - Geocoding service
- [Bootstrap](https://getbootstrap.com/) - CSS framework
- [Font Awesome](https://fontawesome.com/) - Icons

## 📞 Support

For support, email your-email@example.com or open an issue in the repository.

---

**Made with ❤️ by Shaili**
