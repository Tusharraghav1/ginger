const Testimonial = require('../models/Testimonial');
const { fastCache } = require('../utils/cache');

// @desc    Get all approved testimonials
// @route   GET /api/testimonials
// @access  Public
exports.getTestimonials = async (req, res, next) => {
  try {
    const { all } = req.query;
    const query = all === 'true' ? {} : { approved: true };

    const testimonials = await Testimonial.find(query).sort({ isFeatured: -1, createdAt: -1 }).lean();
    res.status(200).json({ success: true, count: testimonials.length, data: testimonials });
  } catch (err) {
    next(err);
  }
};

// @desc    Create testimonial
// @route   POST /api/testimonials
// @access  Public / Private
exports.createTestimonial = async (req, res, next) => {
  try {
    const testimonial = await Testimonial.create(req.body);
    fastCache.invalidateTags('testimonials', 'dashboard');
    res.status(201).json({ success: true, data: testimonial });
  } catch (err) {
    next(err);
  }
};

// @desc    Update testimonial
// @route   PUT /api/testimonials/:id
// @access  Private
exports.updateTestimonial = async (req, res, next) => {
  try {
    const testimonial = await Testimonial.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!testimonial) {
      return res.status(404).json({ success: false, message: 'Testimonial not found' });
    }
    fastCache.invalidateTags('testimonials', 'dashboard');
    res.status(200).json({ success: true, data: testimonial });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete testimonial
// @route   DELETE /api/testimonials/:id
// @access  Private
exports.deleteTestimonial = async (req, res, next) => {
  try {
    const testimonial = await Testimonial.findByIdAndDelete(req.params.id);
    if (!testimonial) {
      return res.status(404).json({ success: false, message: 'Testimonial not found' });
    }
    fastCache.invalidateTags('testimonials', 'dashboard');
    res.status(200).json({ success: true, message: 'Testimonial removed' });
  } catch (err) {
    next(err);
  }
};
