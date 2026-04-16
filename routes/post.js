const express = require('express');
const router = express.Router();
const wrapAsync = require('../utils/wrapAsync.js');
const { isLoggedIn } = require('../middleware.js');
const postController = require('../controllers/post.js');
const multer = require('multer');
const { storage } = require('../cloudConfig.js');
const upload = multer({ storage });

router.get('/', wrapAsync(postController.index));
router.get('/new', isLoggedIn, postController.renderNew);
router.post('/', isLoggedIn, upload.array('images', 5), wrapAsync(postController.create));
router.get('/:id', wrapAsync(postController.show));
router.delete('/:id', isLoggedIn, wrapAsync(postController.destroy));
router.post('/:id/like', isLoggedIn, wrapAsync(postController.toggleLike));
router.post('/:id/comment', isLoggedIn, wrapAsync(postController.addComment));

module.exports = router;
