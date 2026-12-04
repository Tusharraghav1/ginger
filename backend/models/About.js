const mongoose = require('mongoose');

const chefSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  experience: { type: String, default: '10+ Years' },
  bio: { type: String, required: true },
  image: { type: String, required: true }
});

const statSchema = new mongoose.Schema({
  label: { type: String, required: true },
  value: { type: String, required: true },
  icon: { type: String, default: 'Award' }
});

const openingHourSchema = new mongoose.Schema({
  days: { type: String, required: true },
  hours: { type: String, required: true }
});

const aboutSchema = new mongoose.Schema(
  {
    brandName: {
      type: String,
      default: 'Ginger Cafe • Kitchen'
    },
    tagline: {
      type: String,
      default: 'Eat • Relax • Repeat'
    },
    shortIntro: {
      type: String,
      required: true
    },
    story: {
      type: String,
      required: true
    },
    mission: {
      type: String,
      required: true
    },
    vision: {
      type: String,
      required: true
    },
    foodPhilosophy: {
      type: String,
      required: true
    },
    stats: [statSchema],
    chefs: [chefSchema],
    interiorImages: [String],
    openingHours: [openingHourSchema],
    contactInfo: {
      address: { type: String, default: 'Luxury Boulevard, City Center, Metro District' },
      phone: { type: String, default: '+91 98765 43210' },
      email: { type: String, default: 'reservations@gingercafe.com' },
      whatsapp: { type: String, default: '+91 98765 43210' },
      mapQuery: { type: String, default: 'Connaught Place, New Delhi' }
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('About', aboutSchema);
