const express = require('express');
const router = express.Router();
const { getAbout, updateAbout } = require('../controllers/aboutController');
const { protect } = require('../middleware/auth');
const { cacheMiddleware } = require('../utils/cache');

router
  .route('/')
  .get(cacheMiddleware('about', 120), getAbout)
  .put(protect, updateAbout);

module.exports = router;
