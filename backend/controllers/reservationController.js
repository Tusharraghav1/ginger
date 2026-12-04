const Reservation = require('../models/Reservation');
const { fastCache } = require('../utils/cache');

// @desc    Create new table reservation
// @route   POST /api/reservations
// @access  Public
exports.createReservation = async (req, res, next) => {
  try {
    const { customerName, email, phone, reservationDate, reservationTime, guests, seatingPreference, specialRequests } = req.body;

    if (!customerName || !email || !phone || !reservationDate || !reservationTime || !guests) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields (Name, Email, Phone, Date, Time, Number of Guests)'
      });
    }

    // Check past date
    const selectedDate = new Date(reservationDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      return res.status(400).json({
        success: false,
        message: 'Reservation date cannot be in the past'
      });
    }

    // Generate unique reference
    const randomHex = Math.floor(100000 + Math.random() * 900000);
    const bookingReference = `GNT-${randomHex}`;

    const reservation = await Reservation.create({
      bookingReference,
      customerName,
      email,
      phone,
      reservationDate,
      reservationTime,
      guests: Number(guests),
      seatingPreference: seatingPreference || 'No Preference',
      specialRequests: specialRequests || '',
      status: 'Pending'
    });

    fastCache.invalidateTags('dashboard');

    res.status(201).json({
      success: true,
      message: 'Your table reservation request has been received! We will confirm shortly.',
      data: reservation
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all reservations (Admin)
// @route   GET /api/reservations
// @access  Private
exports.getReservations = async (req, res, next) => {
  try {
    const { status, date, search, page, limit } = req.query;
    const query = {};

    if (status && status !== 'all') {
      query.status = status;
    }

    if (date) {
      query.reservationDate = date;
    }

    if (search && search.trim() !== '') {
      query.$or = [
        { bookingReference: { $regex: search.trim(), $options: 'i' } },
        { customerName: { $regex: search.trim(), $options: 'i' } },
        { email: { $regex: search.trim(), $options: 'i' } },
        { phone: { $regex: search.trim(), $options: 'i' } }
      ];
    }

    if (page && limit) {
      const pageNum = parseInt(page, 10) || 1;
      const limitNum = parseInt(limit, 10) || 10;
      const skip = (pageNum - 1) * limitNum;

      const [reservations, total] = await Promise.all([
        Reservation.find(query).sort({ createdAt: -1 }).skip(skip).limit(limitNum).lean(),
        Reservation.countDocuments(query)
      ]);

      return res.status(200).json({
        success: true,
        count: reservations.length,
        total,
        totalPages: Math.ceil(total / limitNum),
        currentPage: pageNum,
        data: reservations
      });
    }

    const reservations = await Reservation.find(query).sort({ createdAt: -1 }).lean();

    res.status(200).json({
      success: true,
      count: reservations.length,
      data: reservations
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single reservation by ID or reference
// @route   GET /api/reservations/:id
// @access  Public / Private
exports.getReservation = async (req, res, next) => {
  try {
    const isReference = req.params.id.toUpperCase().startsWith('GNT-');
    let reservation;

    if (isReference) {
      reservation = await Reservation.findOne({ bookingReference: req.params.id.toUpperCase() }).lean();
    } else {
      reservation = await Reservation.findById(req.params.id).lean();
    }

    if (!reservation) {
      return res.status(404).json({ success: false, message: 'Reservation not found' });
    }

    res.status(200).json({ success: true, data: reservation });
  } catch (err) {
    next(err);
  }
};

// @desc    Update reservation status / notes
// @route   PUT /api/reservations/:id
// @access  Private
exports.updateReservation = async (req, res, next) => {
  try {
    const reservation = await Reservation.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!reservation) {
      return res.status(404).json({ success: false, message: 'Reservation not found' });
    }

    fastCache.invalidateTags('dashboard');

    res.status(200).json({ success: true, data: reservation });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete reservation
// @route   DELETE /api/reservations/:id
// @access  Private
exports.deleteReservation = async (req, res, next) => {
  try {
    const reservation = await Reservation.findByIdAndDelete(req.params.id);
    if (!reservation) {
      return res.status(404).json({ success: false, message: 'Reservation not found' });
    }

    fastCache.invalidateTags('dashboard');

    res.status(200).json({ success: true, message: 'Reservation removed' });
  } catch (err) {
    next(err);
  }
};
