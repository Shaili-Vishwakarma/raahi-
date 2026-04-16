const express = require('express');
const router = express.Router();
const wrapAsync = require('../utils/wrapAsync.js');
const { isLoggedIn } = require('../middleware.js');
const chatController = require('../controllers/chat.js');

router.get('/', isLoggedIn, wrapAsync(chatController.index));
router.get('/start/:listingId', isLoggedIn, wrapAsync(chatController.startChat));
router.get('/start-guide/:experienceId', isLoggedIn, wrapAsync(chatController.startGuideChat));
router.get('/:id', isLoggedIn, wrapAsync(chatController.show));

module.exports = router;
