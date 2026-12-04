const Offer = require('../models/Offer');
const { fastCache } = require('../utils/cache');

// @desc    Get all active offers
// @route   GET /api/offers
// @access  Public
exports.getOffers = async (req, res, next) => {
  try {
    const { all } = req.query;
    const query = all === 'true' ? {} : { isActive: true };

    const offers = await Offer.find(query).sort({ createdAt: -1 }).lean();
    res.status(200).json({ success: true, count: offers.length, data: offers });
  } catch (err) {
    next(err);
  }
};

// @desc    Create offer
// @route   POST /api/offers
// @access  Private
exports.createOffer = async (req, res, next) => {
  try {
    const offer = await Offer.create(req.body);
    fastCache.invalidateTags('offers', 'dashboard');
    res.status(201).json({ success: true, data: offer });
  } catch (err) {
    next(err);
  }
};

// @desc    Update offer
// @route   PUT /api/offers/:id
// @access  Private
exports.updateOffer = async (req, res, next) => {
  try {
    const offer = await Offer.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!offer) {
      return res.status(404).json({ success: false, message: 'Offer not found' });
    }
    fastCache.invalidateTags('offers', 'dashboard');
    res.status(200).json({ success: true, data: offer });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete offer
// @route   DELETE /api/offers/:id
// @access  Private
exports.deleteOffer = async (req, res, next) => {
  try {
    const offer = await Offer.findByIdAndDelete(req.params.id);
    if (!offer) {
      return res.status(404).json({ success: false, message: 'Offer not found' });
    }
    fastCache.invalidateTags('offers', 'dashboard');
    res.status(200).json({ success: true, message: 'Offer removed' });
  } catch (err) {
    next(err);
  }
};
