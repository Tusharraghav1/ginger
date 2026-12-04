const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: [
        'Restaurant Interior',
        'Food Photography',
        'Special Dishes',
        'Events & Celebrations',
        'Customer Moments',
        'Kitchen & Chefs'
      ]
    },
    imageUrl: {
      type: String,
      required: [true, 'Image URL is required']
    },
    caption: {
      type: String,
      default: ''
    },
    isFeatured: {
      type: Boolean,
      default: false
    },
    order: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

gallerySchema.index({ category: 1, isFeatured: 1 });

module.exports = mongoose.model('Gallery', gallerySchema);
