const express = require('express');
const router = express.Router();
const wrapAsync = require('../utils/wrapAsync.js');
const nearbyController = require('../controllers/nearby.js');

router.get('/', nearbyController.renderNearby);
router.get('/search', wrapAsync(nearbyController.searchNearby));

module.exports = router;
