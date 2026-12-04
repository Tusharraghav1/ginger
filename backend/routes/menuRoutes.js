const express = require('express');
const router = express.Router();
const {
  getMenuItems,
  getMenuItem,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem
} = require('../controllers/menuController');
const { protect } = require('../middleware/auth');
const { cacheMiddleware } = require('../utils/cache');

router
  .route('/')
  .get(cacheMiddleware('menu', 60), getMenuItems)
  .post(protect, createMenuItem);

router
  .route('/:id')
  .get(getMenuItem)
  .put(protect, updateMenuItem)
  .delete(protect, deleteMenuItem);

module.exports = router;
