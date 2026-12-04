const Contact = require('../models/Contact');
const { fastCache } = require('../utils/cache');

// @desc    Submit Contact or Catering Inquiry
// @route   POST /api/contact
// @access  Public
exports.createContact = async (req, res, next) => {
  try {
    const { fullName, email, phone, subject, message, type, eventDate, guestCount } = req.body;

    if (!fullName || !email || !phone || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields (Name, Email, Phone, Message)'
      });
    }

    const contact = await Contact.create({
      fullName,
      email,
      phone,
      subject: subject || (type === 'catering' ? 'Catering Inquiry' : 'General Contact'),
      message,
      type: type || 'general',
      eventDate,
      guestCount: guestCount ? Number(guestCount) : undefined
    });

    fastCache.invalidateTags('dashboard');

    res.status(201).json({
      success: true,
      message: 'Thank you! Your message has been sent. Our team will get back to you shortly.',
      data: contact
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all inquiries (Admin)
// @route   GET /api/contact
// @access  Private
exports.getContacts = async (req, res, next) => {
  try {
    const { type, status, page, limit } = req.query;
    const query = {};

    if (type && type !== 'all') {
      query.type = type;
    }

    if (status && status !== 'all') {
      query.status = status;
    }

    if (page && limit) {
      const pageNum = parseInt(page, 10) || 1;
      const limitNum = parseInt(limit, 10) || 10;
      const skip = (pageNum - 1) * limitNum;

      const [contacts, total] = await Promise.all([
        Contact.find(query).sort({ createdAt: -1 }).skip(skip).limit(limitNum).lean(),
        Contact.countDocuments(query)
      ]);

      return res.status(200).json({
        success: true,
        count: contacts.length,
        total,
        totalPages: Math.ceil(total / limitNum),
        currentPage: pageNum,
        data: contacts
      });
    }

    const contacts = await Contact.find(query).sort({ createdAt: -1 }).lean();

    res.status(200).json({
      success: true,
      count: contacts.length,
      data: contacts
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update inquiry status / notes
// @route   PUT /api/contact/:id
// @access  Private
exports.updateContact = async (req, res, next) => {
  try {
    const contact = await Contact.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!contact) {
      return res.status(404).json({ success: false, message: 'Inquiry not found' });
    }

    fastCache.invalidateTags('dashboard');

    res.status(200).json({ success: true, data: contact });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete inquiry
// @route   DELETE /api/contact/:id
// @access  Private
exports.deleteContact = async (req, res, next) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) {
      return res.status(404).json({ success: false, message: 'Inquiry not found' });
    }

    fastCache.invalidateTags('dashboard');

    res.status(200).json({ success: true, message: 'Inquiry removed' });
  } catch (err) {
    next(err);
  }
};
