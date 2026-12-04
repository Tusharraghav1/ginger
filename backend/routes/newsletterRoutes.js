const express = require('express');
const router = express.Router();
const { subscribe, getSubscribers } = require('../controllers/newsletterController');
const { protect } = require('../middleware/auth');

router
  .route('/')
  .post(subscribe)
  .get(protect, getSubscribers);

module.exports = router;
