const Newsletter = require('../models/Newsletter');

// @desc    Subscribe to newsletter
// @route   POST /api/newsletter
// @access  Public
exports.subscribe = async (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ success: false, message: 'Please provide an email address' });
    }

    const existing = await Newsletter.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(200).json({
        success: true,
        message: 'You are already subscribed to the Ginger VIP newsletter!'
      });
    }

    await Newsletter.create({ email: email.toLowerCase() });

    res.status(201).json({
      success: true,
      message: 'Thank you for subscribing to Ginger Cafe • Kitchen updates!'
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get subscribers (Admin)
// @route   GET /api/newsletter
// @access  Private
exports.getSubscribers = async (req, res, next) => {
  try {
    const subscribers = await Newsletter.find().sort({ createdAt: -1 }).lean();
    res.status(200).json({ success: true, count: subscribers.length, data: subscribers });
  } catch (err) {
    next(err);
  }
};
