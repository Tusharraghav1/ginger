const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema(
  {
    bookingReference: {
      type: String,
      unique: true,
      uppercase: true,
      trim: true
    },
    customerName: {
      type: String,
      required: [true, 'Customer name is required'],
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
    reservationDate: {
      type: String,
      required: [true, 'Reservation date is required']
    },
    reservationTime: {
      type: String,
      required: [true, 'Reservation time is required']
    },
    guests: {
      type: Number,
      required: [true, 'Number of guests is required'],
      min: [1, 'At least 1 guest required'],
      max: [50, 'Max 50 guests per online booking']
    },
    seatingPreference: {
      type: String,
      enum: ['Main Dining Hall', 'Outdoor Terrace', 'Private Dining Lounge', 'Rooftop Garden', 'No Preference'],
      default: 'No Preference'
    },
    specialRequests: {
      type: String,
      default: ''
    },
    status: {
      type: String,
      enum: ['Pending', 'Confirmed', 'Cancelled', 'Completed'],
      default: 'Pending'
    },
    adminNotes: {
      type: String,
      default: ''
    }
  },
  {
    timestamps: true
  }
);

reservationSchema.pre('save', function (next) {
  if (!this.bookingReference) {
    const randomHex = Math.floor(100000 + Math.random() * 900000);
    this.bookingReference = `GNT-${randomHex}`;
  }
  next();
});

reservationSchema.index({ bookingReference: 1, reservationDate: 1, status: 1 });

module.exports = mongoose.model('Reservation', reservationSchema);
