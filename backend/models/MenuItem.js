const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Food item name is required'],
      trim: true,
      maxlength: 120
    },
    slug: {
      type: String,
      lowercase: true,
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price must be positive']
    },
    discountPrice: {
      type: Number,
      default: 0
    },
    image: {
      type: String,
      required: [true, 'Food image URL is required']
    },
    isVeg: {
      type: Boolean,
      default: true
    },
    ingredients: {
      type: [String],
      default: []
    },
    isAvailable: {
      type: Boolean,
      default: true
    },
    isFeatured: {
      type: Boolean,
      default: false
    },
    isBestseller: {
      type: Boolean,
      default: false
    },
    rating: {
      type: Number,
      default: 4.8,
      min: 1,
      max: 5
    },
    ratingCount: {
      type: Number,
      default: 24
    },
    spiceLevel: {
      type: String,
      enum: ['Mild', 'Medium', 'Spicy', 'Chef Special'],
      default: 'Medium'
    },
    preparationTime: {
      type: String,
      default: '15-20 mins'
    }
  },
  {
    timestamps: true
  }
);

menuItemSchema.pre('save', function (next) {
  if (this.isModified('name')) {
    this.slug = this.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  }
  next();
});

menuItemSchema.index({ category: 1, isAvailable: 1, isVeg: 1 });
menuItemSchema.index({ isFeatured: 1, isBestseller: 1 });
menuItemSchema.index({ name: 'text', description: 'text', ingredients: 'text' });

module.exports = mongoose.model('MenuItem', menuItemSchema);
