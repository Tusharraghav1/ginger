const About = require('../models/About');
const { fastCache } = require('../utils/cache');

// @desc    Get About Us content & restaurant details
// @route   GET /api/about
// @access  Public
exports.getAbout = async (req, res, next) => {
  try {
    let about = await About.findOne().lean();
    if (!about) {
      about = {
        brandName: 'Ginger Cafe • Kitchen',
        tagline: 'Eat • Relax • Repeat',
        shortIntro: 'Experience culinary artistry blended with rich Indian heritage and world-class multi-cuisine flavors.',
        story: 'Founded with a passion for exceptional hospitality, Ginger Cafe • Kitchen brings together authentic regional recipes and contemporary gastronomy in a luxurious setting.',
        mission: 'To create unforgettable dining moments where food, atmosphere, and warmth converge effortlessly.',
        vision: 'To be the benchmark of multi-cuisine excellence and thoughtful culinary hospitality.',
        foodPhilosophy: 'Farm-fresh ingredients, slow cooking traditions, no artificial compromises.',
        stats: [
          { label: 'Happy Diners', value: '50K+', icon: 'Users' },
          { label: 'Chef Curated Dishes', value: '120+', icon: 'Utensils' },
          { label: 'Years of Culinary Art', value: '8+', icon: 'Award' },
          { label: 'Customer Rating', value: '4.9 ★', icon: 'Star' }
        ],
        chefs: [],
        interiorImages: [],
        openingHours: [
          { days: 'Monday - Thursday', hours: '11:00 AM - 11:00 PM' },
          { days: 'Friday - Sunday', hours: '11:00 AM - 12:00 Midnight' }
        ],
        contactInfo: {
          address: 'Luxury Promenade, Grand Avenue, Metro Center, New Delhi 110001',
          phone: '+91 98765 43210',
          email: 'reservations@gingercafe.com',
          whatsapp: '+919876543210',
          mapQuery: 'Connaught Place, New Delhi'
        }
      };
    }

    res.status(200).json({ success: true, data: about });
  } catch (err) {
    next(err);
  }
};

// @desc    Update About Us content (Admin)
// @route   PUT /api/about
// @access  Private
exports.updateAbout = async (req, res, next) => {
  try {
    let about = await About.findOne();

    if (!about) {
      about = await About.create(req.body);
    } else {
      about = await About.findByIdAndUpdate(about._id, req.body, {
        new: true,
        runValidators: true
      });
    }

    fastCache.invalidateTags('about');

    res.status(200).json({ success: true, data: about });
  } catch (err) {
    next(err);
  }
};
