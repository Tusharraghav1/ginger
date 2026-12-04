const express = require('express');
const router = express.Router();
const { getStats } = require('../controllers/dashboardController');
const { protect } = require('../middleware/auth');
const { cacheMiddleware } = require('../utils/cache');

router.get('/stats', protect, cacheMiddleware('dashboard', 10), getStats);

module.exports = router;
