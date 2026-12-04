const express = require('express');
const router = express.Router();
const {
  getTestimonials,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial
} = require('../controllers/testimonialController');
const { protect } = require('../middleware/auth');
const { cacheMiddleware } = require('../utils/cache');

router
  .route('/')
  .get(cacheMiddleware('testimonials', 120), getTestimonials)
  .post(createTestimonial);

router
  .route('/:id')
  .put(protect, updateTestimonial)
  .delete(protect, deleteTestimonial);

module.exports = router;
