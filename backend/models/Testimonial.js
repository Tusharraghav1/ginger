const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: [true, 'Customer name is required'],
      trim: true
    },
    role: {
      type: String,
      default: 'Valued Guest'
    },
    rating: {
      type: Number,
      required: [true, 'Rating is required'],
      min: 1,
      max: 5,
      default: 5
    },
    comment: {
      type: String,
      required: [true, 'Review comment is required'],
      trim: true
    },
    avatar: {
      type: String,
      default: ''
    },
    isFeatured: {
      type: Boolean,
      default: true
    },
    approved: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

testimonialSchema.index({ approved: 1, isFeatured: 1 });

module.exports = mongoose.model('Testimonial', testimonialSchema);
