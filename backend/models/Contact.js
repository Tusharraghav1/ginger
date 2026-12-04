const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email']
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true
    },
    subject: {
      type: String,
      default: 'General Inquiry',
      trim: true
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
      trim: true
    },
    type: {
      type: String,
      enum: ['general', 'catering', 'event', 'feedback'],
      default: 'general'
    },
    status: {
      type: String,
      enum: ['new', 'in_progress', 'replied', 'closed'],
      default: 'new'
    },
    eventDate: {
      type: String
    },
    guestCount: {
      type: Number
    },
    notes: {
      type: String,
      default: ''
    }
  },
  {
    timestamps: true
  }
);

contactSchema.index({ type: 1, status: 1, createdAt: -1 });

module.exports = mongoose.model('Contact', contactSchema);
