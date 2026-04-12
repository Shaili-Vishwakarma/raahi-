const express = require('express');
const router = express.Router();
const wrapAsync = require('../utils/wrapAsync.js');
const { isLoggedIn } = require('../middleware.js');
const bookingController = require('../controllers/booking.js');

// Booking page for a listing
router.get('/listings/:id/book', isLoggedIn, wrapAsync(bookingController.renderBookingPage));

// Create Razorpay order (AJAX)
router.post('/listings/:id/book/order', isLoggedIn, wrapAsync(bookingController.createOrder));

// Verify payment (AJAX)
router.post('/listings/:id/book/verify', isLoggedIn, wrapAsync(bookingController.verifyPayment));

// My bookings list
router.get('/bookings', isLoggedIn, wrapAsync(bookingController.myBookings));

// Cancel booking
router.post('/bookings/:id/cancel', isLoggedIn, wrapAsync(bookingController.cancelBooking));

module.exports = router;
