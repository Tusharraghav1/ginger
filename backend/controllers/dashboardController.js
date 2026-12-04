const MenuItem = require('../models/MenuItem');
const Reservation = require('../models/Reservation');
const Contact = require('../models/Contact');
const Gallery = require('../models/Gallery');
const Offer = require('../models/Offer');
const Testimonial = require('../models/Testimonial');

// @desc    Get Admin Dashboard Summary Stats
// @route   GET /api/dashboard/stats
// @access  Private
exports.getStats = async (req, res, next) => {
  try {
    const [
      totalMenuItems,
      totalReservations,
      pendingReservations,
      totalContacts,
      newContacts,
      totalGalleryImages,
      totalOffers,
      totalTestimonials,
      recentReservations,
      recentContacts
    ] = await Promise.all([
      MenuItem.countDocuments(),
      Reservation.countDocuments(),
      Reservation.countDocuments({ status: 'Pending' }),
      Contact.countDocuments(),
      Contact.countDocuments({ status: 'new' }),
      Gallery.countDocuments(),
      Offer.countDocuments(),
      Testimonial.countDocuments(),
      Reservation.find().sort({ createdAt: -1 }).limit(5).lean(),
      Contact.find().sort({ createdAt: -1 }).limit(5).lean()
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalMenuItems,
        totalReservations,
        pendingReservations,
        totalContacts,
        newContacts,
        totalGalleryImages,
        totalOffers,
        totalTestimonials,
        recentReservations,
        recentContacts
      }
    });
  } catch (err) {
    next(err);
  }
};
