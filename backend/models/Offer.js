const mongoose = require('mongoose');

const offerSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Offer title is required'],
      trim: true
    },
    code: {
      type: String,
      required: [true, 'Promo code is required'],
      uppercase: true,
      trim: true
    },
    discountPercent: {
      type: Number,
      default: 0
    },
    discountAmount: {
      type: Number,
      default: 0
    },
    description: {
      type: String,
      required: [true, 'Offer description is required']
    },
    validUntil: {
      type: Date,
      required: [true, 'Validity date is required']
    },
    terms: {
      type: [String],
      default: []
    },
    bannerImage: {
      type: String,
      default: ''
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

offerSchema.index({ isActive: 1, validUntil: 1 });

module.exports = mongoose.model('Offer', offerSchema);
