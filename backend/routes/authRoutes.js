const express = require('express');
const router = express.Router();
const { login, logout, getMe, updateDetails } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

router.post('/login', login);
router.post('/logout', logout);
router.get('/me', protect, getMe);
router.put('/update-details', protect, updateDetails);

module.exports = router;
