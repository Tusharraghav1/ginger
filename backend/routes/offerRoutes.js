const express = require('express');
const router = express.Router();
const {
  getOffers,
  createOffer,
  updateOffer,
  deleteOffer
} = require('../controllers/offerController');
const { protect } = require('../middleware/auth');
const { cacheMiddleware } = require('../utils/cache');

router
  .route('/')
  .get(cacheMiddleware('offers', 60), getOffers)
  .post(protect, createOffer);

router
  .route('/:id')
  .put(protect, updateOffer)
  .delete(protect, deleteOffer);

module.exports = router;
