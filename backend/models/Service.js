const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Service title is required'],
      trim: true
    },
    slug: {
      type: String,
      lowercase: true,
      trim: true
    },
    shortDescription: {
      type: String,
      required: [true, 'Short description is required']
    },
    fullDescription: {
      type: String,
      required: [true, 'Full description is required']
    },
    icon: {
      type: String,
      default: 'Utensils'
    },
    image: {
      type: String,
      required: [true, 'Service image is required']
    },
    features: {
      type: [String],
      default: []
    },
    order: {
      type: Number,
      default: 0
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

serviceSchema.pre('save', function (next) {
  if (this.isModified('title')) {
    this.slug = this.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  }
  next();
});

module.exports = mongoose.model('Service', serviceSchema);
