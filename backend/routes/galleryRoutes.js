const express = require('express');
const router = express.Router();
const {
  getGalleryImages,
  createGalleryImage,
  updateGalleryImage,
  deleteGalleryImage
} = require('../controllers/galleryController');
const { protect } = require('../middleware/auth');
const { cacheMiddleware } = require('../utils/cache');

router
  .route('/')
  .get(cacheMiddleware('gallery', 120), getGalleryImages)
  .post(protect, createGalleryImage);

router
  .route('/:id')
  .put(protect, updateGalleryImage)
  .delete(protect, deleteGalleryImage);

module.exports = router;
