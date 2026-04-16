const Experience = require('../models/experience.js');
const ExpressError = require('../utils/ExpressError.js');

const geocode = async (location, country) => {
    try {
        const query = `${location}, ${country}`;
        const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=1`, {
            headers: { 'User-Agent': 'Raahi/1.0', 'Accept': 'application/json' }
        });
        if (!res.ok) return { coordinates: [78.9629, 20.5937] };
        const data = await res.json();
        if (data && data.length > 0) return { coordinates: [parseFloat(data[0].lon), parseFloat(data[0].lat)] };
        return { coordinates: [78.9629, 20.5937] };
    } catch (e) {
        return { coordinates: [78.9629, 20.5937] };
    }
};

module.exports.index = async (req, res) => {
    const { search, lat, lng, page = 1 } = req.query;
    const LIMIT = 12;
    let query = {};
    if (search) {
        const regex = new RegExp(search.trim(), 'i');
        query.$or = [{ title: regex }, { location: regex }, { description: regex }];
    }
    let experiences, totalPages = 1;
    if (lat && lng && !isNaN(lat) && !isNaN(lng)) {
        experiences = await Experience.find({
            ...query,
            geometry: { $nearSphere: { $geometry: { type: 'Point', coordinates: [parseFloat(lng), parseFloat(lat)] }, $maxDistance: 50000 } }
        }).limit(40).populate('guide', 'username');
    } else {
        const result = await Experience.paginate(query, {
            page: parseInt(page), limit: LIMIT,
            sort: { createdAt: -1 },
            populate: { path: 'guide', select: 'username' }
        });
        experiences = result.docs;
        totalPages = result.totalPages;
    }
    res.render('experiences/index', { experiences, search: search || '', currentPage: parseInt(page), totalPages });
};

module.exports.show = async (req, res) => {
    const experience = await Experience.findById(req.params.id)
        .populate('guide', 'username email')
        .populate({ path: 'reviews', populate: { path: 'author', select: 'username' } });
    if (!experience) { req.flash('error', 'Experience not found'); return res.redirect('/experiences'); }
    await Experience.findByIdAndUpdate(req.params.id, { $inc: { views: 1 } });
    const [lng, lat] = experience.geometry.coordinates;
    res.render('experiences/show', { experience, lat, lng });
};

module.exports.renderNew = (req, res) => res.render('experiences/new');

module.exports.create = async (req, res) => {
    if (!req.file) { req.flash('error', 'Please upload an image'); return res.redirect('/experiences/new'); }
    const exp = new Experience(req.body.experience);
    exp.guide = req.user._id;
    exp.image = { url: req.file.path, filename: req.file.filename };
    if (req.body.experience.includes) {
        exp.includes = Array.isArray(req.body.experience.includes)
            ? req.body.experience.includes
            : [req.body.experience.includes];
    }
    const geo = await geocode(exp.location, exp.country);
    exp.geometry = { type: 'Point', coordinates: geo.coordinates };
    await exp.save();
    req.flash('success', 'Experience listed!');
    res.redirect('/experiences');
};

module.exports.renderEdit = async (req, res) => {
    const experience = await Experience.findById(req.params.id);
    if (!experience) { req.flash('error', 'Not found'); return res.redirect('/experiences'); }
    if (!experience.guide.equals(req.user._id)) {
        req.flash('error', 'Not authorized');
        return res.redirect('/experiences/' + req.params.id);
    }
    res.render('experiences/edit', { experience });
};

module.exports.update = async (req, res) => {
    const experience = await Experience.findByIdAndUpdate(req.params.id, req.body.experience, { new: true });
    if (!experience) throw new ExpressError(404, 'Not found');
    if (req.file) { experience.image = { url: req.file.path, filename: req.file.filename }; }
    const geo = await geocode(experience.location, experience.country);
    experience.geometry = { type: 'Point', coordinates: geo.coordinates };
    await experience.save();
    req.flash('success', 'Experience updated!');
    res.redirect('/experiences/' + experience._id);
};

module.exports.destroy = async (req, res) => {
    const experience = await Experience.findById(req.params.id);
    if (!experience) throw new ExpressError(404, 'Not found');
    if (!experience.guide.equals(req.user._id)) {
        req.flash('error', 'Not authorized');
        return res.redirect('/experiences');
    }
    await Experience.findByIdAndDelete(req.params.id);
    req.flash('success', 'Experience deleted');
    res.redirect('/experiences');
};

// ── Booking ──────────────────────────────────────────────────────────────
const Razorpay = require('razorpay');
const crypto = require('crypto');
const Booking = require('../models/booking.js');

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
});

module.exports.renderBook = async (req, res) => {
    const experience = await Experience.findById(req.params.id).populate('guide', 'username');
    if (!experience) { req.flash('error', 'Experience not found'); return res.redirect('/experiences'); }
    if (experience.guide._id.equals(req.user._id)) {
        req.flash('error', "You can't book your own experience");
        return res.redirect('/experiences/' + experience._id);
    }
    res.render('experiences/book', {
        experience,
        razorpayKeyId: process.env.RAZORPAY_KEY_ID
    });
};

module.exports.createOrder = async (req, res) => {
    const { date, guests = 1 } = req.body;
    const experience = await Experience.findById(req.params.id);
    if (!experience) throw new ExpressError(404, 'Experience not found');
    if (experience.price === 0) throw new ExpressError(400, 'This experience is free');

    const numGuests = parseInt(guests) || 1;
    const totalAmount = experience.price * numGuests;
    const amountInPaise = totalAmount * 100;

    const order = await razorpay.orders.create({
        amount: amountInPaise,
        currency: 'INR',
        receipt: 'exp_' + Date.now()
    });

    const booking = new Booking({
        listing: experience._id,
        user: req.user._id,
        checkIn: new Date(date),
        checkOut: new Date(date),
        nights: numGuests,
        pricePerNight: experience.price,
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
        title: experience.title,
        guests: numGuests,
        totalAmount
    });
};

module.exports.verifyPayment = async (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, bookingId } = req.body;
    const body = razorpay_order_id + '|' + razorpay_payment_id;
    const expected = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET).update(body).digest('hex');
    if (expected !== razorpay_signature) return res.json({ success: false });
    const booking = await Booking.findById(bookingId);
    if (!booking || !booking.user.equals(req.user._id)) return res.json({ success: false });
    await Booking.findByIdAndUpdate(bookingId, {
        razorpayPaymentId: razorpay_payment_id,
        razorpaySignature: razorpay_signature,
        status: 'confirmed',
        paymentStatus: 'paid'
    });
    res.json({ success: true, bookingId });
};
