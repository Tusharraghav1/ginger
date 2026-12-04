const express = require('express');
const router = express.Router();
const {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory
} = require('../controllers/categoryController');
const { protect } = require('../middleware/auth');
const { cacheMiddleware } = require('../utils/cache');

router
  .route('/')
  .get(cacheMiddleware('category', 120), getCategories)
  .post(protect, createCategory);

router
  .route('/:id')
  .put(protect, updateCategory)
  .delete(protect, deleteCategory);

module.exports = router;
