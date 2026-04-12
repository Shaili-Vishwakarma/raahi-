if(process.env.NODE_ENV != "production") {
  require('dotenv').config();
}

const express = require('express');
const app = express();
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const path = require('path');
const ejsMate = require('ejs-mate');
const ExpressError = require("./utils/ExpressError.js");
const session = require("express-session");
const flash = require("connect-flash");
const passport = require('passport');
const LocalStrategy = require('passport-local');
const User = require('./models/user.js');
const rateLimit = require('express-rate-limit');

const listingsRoute  = require("./routes/listing.js")
const reviewsRoute   = require("./routes/review.js")
const userRoute      = require("./routes/user.js")
const dashboardRoute = require("./routes/dashboard.js")
const mapRoute       = require("./routes/map.js")
const bookingRoute   = require("./routes/booking.js")

const dbUrl = process.env.ATLASDB_URL || 'mongodb://127.0.0.1:27017/raahi';

app.engine('ejs', ejsMate);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

main().then(() => console.log('Connected to MongoDB'))
.catch(err => console.log(err));

async function main() {
  await mongoose.connect(dbUrl);
}

// MongoDB connection error handler
mongoose.connection.on('error', (err) => {
  console.error('MongoDB connection error:', err);
});

// session options
const sessionOptions = {
  secret: process.env.SESSION_SECRET || 'raahi-secret',
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true,
  }
};



app.use(session(sessionOptions));
app.use(flash());

// passport configuration strategy
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// flash middleware
app.use((req, res, next ) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user;
  res.locals.search = req.query.search || '';
  res.locals.category = req.query.category || 'all';
  res.locals.fullWidth = false;
  res.locals.mapPage = false;
  next();
});


// other routes
app.use("/listings",  listingsRoute);
app.use("/listings/:id/reviews", reviewsRoute);

// Rate limit auth routes — 10 attempts per 15 minutes
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: 'Too many login attempts. Please try again in 15 minutes.',
  standardHeaders: true,
  legacyHeaders: false
});
app.use("/login",  authLimiter);
app.use("/signup", authLimiter);

app.use("/",          userRoute);
app.use("/dashboard", dashboardRoute);
app.use("/map",       mapRoute);
app.use("/",          bookingRoute);


// page not found error
app.use((req, res, next) => {
  next(new ExpressError(404, "Page not found!"));
});

// error handling middleware
app.use((err, req, res, next) => {
  let { status = 500, message = "Something went wrong!" } = err;
  
  // Handle Mongoose validation errors
  if (err.name === 'ValidationError') {
    status = 400;
    const messages = Object.values(err.errors).map(e => e.message);
    message = `Validation Error: ${messages.join(', ')}`;
  }
  
  // Handle Mongoose CastError (invalid ID format)
  if (err.name === 'CastError') {
    status = 400;
    message = `Invalid ${err.path}: ${err.value}`;
  }
  
  // Render error page
  res.status(status).render("listings/error", { message });
});

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000/listings');
});