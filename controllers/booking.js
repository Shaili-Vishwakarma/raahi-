const Razorpay = require('razorpay');
const crypto = require('crypto');
const Booking = require('../models/booking.js');
const Listing = require('../models/listing.js');
const ExpressError = require('../utils/ExpressError.js');

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
});

// GET /listings/:id/book — show booking page
module.exports.renderBookingPage = async (req, res) => {
    const listing = await Listing.findById(req.params.id).populate('owner');
    if (!listing) {
        req.flash('error', 'Listing not found');
        return res.redirect('/listings');
    }

    if (listing.price === 0) {
        req.flash('error', 'This listing is free — no booking required.');
        return res.redirect('/listings/' + req.params.id);
    }

    // Get already booked dates for this listing
    const bookings = await Booking.find({
        listing: listing._id,
        status: { $ne: 'cancelled' },
        checkOut: { $gte: new Date() }
    }).select('checkIn checkOut');

    const bookedDates = bookings.map(b => ({
        checkIn: b.checkIn,
        checkOut: b.checkOut
    }));

    res.render('listings/book', {
        listing,
        bookedDates: JSON.stringify(bookedDates),
        razorpayKeyId: process.env.RAZORPAY_KEY_ID
    });
};

// POST /listings/:id/book/order — create Razorpay order
module.exports.createOrder = async (req, res) => {
    const { checkIn, checkOut } = req.body;
    const listing = await Listing.findById(req.params.id);
    if (!listing) throw new ExpressError(404, 'Listing not found');

    if (listing.price === 0) throw new ExpressError(400, 'This listing is free — no payment required');

    const checkInDate  = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    const today = new Date(); today.setHours(0,0,0,0);

    if (checkInDate < today)  throw new ExpressError(400, 'Check-in date cannot be in the past');
    if (checkOutDate <= checkInDate) throw new ExpressError(400, 'Check-out must be after check-in');

    const nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));

    const totalAmount = listing.price * nights;
    const amountInPaise = totalAmount * 100; // Razorpay uses paise

    const order = await razorpay.orders.create({
        amount: amountInPaise,
        currency: 'INR',
        receipt: `booking_${Date.now()}`,
        notes: {
            listingId: listing._id.toString(),
            userId: req.user._id.toString(),
            checkIn,
            checkOut,
            nights: nights.toString()
        }
    });

    // Save pending booking
    const booking = new Booking({
        listing: listing._id,
        user: req.user._id,
        checkIn: checkInDate,
        checkOut: checkOutDate,
        nights,
        pricePerNight: listing.price,
        totalAmount,
        razorpayOrderId: order.id,
        status: 'pending',
        paymentStatus: 'unpaid'
    });
    await booking.save();

    res.json({
        orderId: order.id,
        amount: amountInPaise,
        currency: 'INR',
        bookingId: booking._id,
        keyId: process.env.RAZORPAY_KEY_ID,
        listingTitle: listing.title,
        nights,
        totalAmount
    });
};

// POST /listings/:id/book/verify — verify payment signature
module.exports.verifyPayment = async (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, bookingId } = req.body;

    // Verify signature
    const body = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSignature = crypto
        .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
        .update(body)
        .digest('hex');

    if (expectedSignature !== razorpay_signature) {
        return res.json({ success: false, message: 'Payment verification failed' });
    }

    // Update booking — verify ownership first
    const booking = await Booking.findById(bookingId);
    if (!booking) return res.json({ success: false, message: 'Booking not found' });
    if (!booking.user.equals(req.user._id)) return res.json({ success: false, message: 'Unauthorized' });

    await Booking.findByIdAndUpdate(bookingId, {
        razorpayPaymentId: razorpay_payment_id,
        razorpaySignature: razorpay_signature,
        status: 'confirmed',
        paymentStatus: 'paid'
    });

    res.json({ success: true, bookingId });
};

// GET /bookings — user's bookings in dashboard
module.exports.myBookings = async (req, res) => {
    const bookings = await Booking.find({ user: req.user._id })
        .populate('listing')
        .sort({ createdAt: -1 });
    res.render('bookings/index', { bookings });
};

// POST /bookings/:id/cancel
module.exports.cancelBooking = async (req, res) => {
    const booking = await Booking.findById(req.params.id);
    if (!booking) throw new ExpressError(404, 'Booking not found');
    if (!booking.user.equals(req.user._id)) throw new ExpressError(403, 'Not authorized');

    booking.status = 'cancelled';
    await booking.save();
    req.flash('success', 'Booking cancelled');
    res.redirect('/bookings');
};
