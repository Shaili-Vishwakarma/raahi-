const express = require('express');
const router = express.Router();
const wrapAsync = require('../utils/wrapAsync.js');
const mapController = require('../controllers/mapController.js');

router.get('/', wrapAsync(mapController.renderMapPage));

module.exports = router;
