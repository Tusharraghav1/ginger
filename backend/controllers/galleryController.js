const Gallery = require('../models/Gallery');
const { fastCache } = require('../utils/cache');

// @desc    Get all gallery images with optional category filter
// @route   GET /api/gallery
// @access  Public
exports.getGalleryImages = async (req, res, next) => {
  try {
    const { category, featured } = req.query;
    const query = {};

    if (category && category !== 'All' && category !== 'all') {
      query.category = category;
    }

    if (featured === 'true') {
      query.isFeatured = true;
    }

    const images = await Gallery.find(query).sort({ order: 1, createdAt: -1 }).lean();
    res.status(200).json({ success: true, count: images.length, data: images });
  } catch (err) {
    next(err);
  }
};

// @desc    Create gallery image
// @route   POST /api/gallery
// @access  Private
exports.createGalleryImage = async (req, res, next) => {
  try {
    const image = await Gallery.create(req.body);
    fastCache.invalidateTags('gallery', 'dashboard');
    res.status(201).json({ success: true, data: image });
  } catch (err) {
    next(err);
  }
};

// @desc    Update gallery image
// @route   PUT /api/gallery/:id
// @access  Private
exports.updateGalleryImage = async (req, res, next) => {
  try {
    const image = await Gallery.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!image) {
      return res.status(404).json({ success: false, message: 'Image not found' });
    }
    fastCache.invalidateTags('gallery', 'dashboard');
    res.status(200).json({ success: true, data: image });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete gallery image
// @route   DELETE /api/gallery/:id
// @access  Private
exports.deleteGalleryImage = async (req, res, next) => {
  try {
    const image = await Gallery.findByIdAndDelete(req.params.id);
    if (!image) {
      return res.status(404).json({ success: false, message: 'Image not found' });
    }
    fastCache.invalidateTags('gallery', 'dashboard');
    res.status(200).json({ success: true, message: 'Image removed' });
  } catch (err) {
    next(err);
  }
};
