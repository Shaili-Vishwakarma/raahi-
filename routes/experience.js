const express = require('express');
const router = express.Router();
const wrapAsync = require('../utils/wrapAsync.js');
const { isLoggedIn } = require('../middleware.js');
const expController = require('../controllers/experience.js');
const multer = require('multer');
const { storage } = require('../cloudConfig.js');
const upload = multer({ storage });

router.route('/')
    .get(wrapAsync(expController.index))
    .post(isLoggedIn, upload.single('experience[image][url]'), wrapAsync(expController.create));

router.get('/new', isLoggedIn, expController.renderNew);

router.route('/:id')
    .get(wrapAsync(expController.show))
    .put(isLoggedIn, upload.single('experience[image][url]'), wrapAsync(expController.update))
    .delete(isLoggedIn, wrapAsync(expController.destroy));

router.get('/:id/edit', isLoggedIn, expController.renderEdit);

// Booking page for experience
router.get('/:id/book', isLoggedIn, wrapAsync(expController.renderBook));
router.post('/:id/book/order', isLoggedIn, wrapAsync(expController.createOrder));
router.post('/:id/book/verify', isLoggedIn, wrapAsync(expController.verifyPayment));

module.exports = router;
