const MenuItem = require('../models/MenuItem');
const { fastCache } = require('../utils/cache');

// @desc    Get all menu items with search, filter, sort & pagination
// @route   GET /api/menu
// @access  Public
exports.getMenuItems = async (req, res, next) => {
  try {
    const { category, isVeg, isBestseller, isFeatured, search, sort, page, limit, availableOnly } = req.query;

    const query = {};

    if (category && category !== 'All Items' && category !== 'all') {
      query.category = { $regex: new RegExp(`^${category}$`, 'i') };
    }

    if (isVeg !== undefined && isVeg !== '') {
      query.isVeg = isVeg === 'true' || isVeg === true;
    }

    if (isBestseller === 'true') {
      query.isBestseller = true;
    }

    if (isFeatured === 'true') {
      query.isFeatured = true;
    }

    if (availableOnly === 'true') {
      query.isAvailable = true;
    }

    if (search && search.trim() !== '') {
      query.$or = [
        { name: { $regex: search.trim(), $options: 'i' } },
        { description: { $regex: search.trim(), $options: 'i' } },
        { category: { $regex: search.trim(), $options: 'i' } }
      ];
    }

    let sortOption = { isBestseller: -1, createdAt: -1 };
    if (sort === 'price_asc') {
      sortOption = { price: 1 };
    } else if (sort === 'price_desc') {
      sortOption = { price: -1 };
    } else if (sort === 'rating') {
      sortOption = { rating: -1 };
    } else if (sort === 'name_asc') {
      sortOption = { name: 1 };
    }

    // Check if pagination is requested
    if (page && limit) {
      const pageNum = parseInt(page, 10) || 1;
      const limitNum = parseInt(limit, 10) || 12;
      const skip = (pageNum - 1) * limitNum;

      const [items, total] = await Promise.all([
        MenuItem.find(query).sort(sortOption).skip(skip).limit(limitNum).lean(),
        MenuItem.countDocuments(query)
      ]);

      return res.status(200).json({
        success: true,
        count: items.length,
        total,
        totalPages: Math.ceil(total / limitNum),
        currentPage: pageNum,
        data: items
      });
    }

    // Return all matching items
    const items = await MenuItem.find(query).sort(sortOption).lean();

    res.status(200).json({
      success: true,
      count: items.length,
      data: items
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single menu item
// @route   GET /api/menu/:id
// @access  Public
exports.getMenuItem = async (req, res, next) => {
  try {
    const item = await MenuItem.findById(req.params.id).lean();
    if (!item) {
      return res.status(404).json({ success: false, message: 'Menu item not found' });
    }
    res.status(200).json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

// @desc    Create new menu item
// @route   POST /api/menu
// @access  Private
exports.createMenuItem = async (req, res, next) => {
  try {
    const item = await MenuItem.create(req.body);
    fastCache.invalidateTags('menu', 'dashboard');
    res.status(201).json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

// @desc    Update menu item
// @route   PUT /api/menu/:id
// @access  Private
exports.updateMenuItem = async (req, res, next) => {
  try {
    const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!item) {
      return res.status(404).json({ success: false, message: 'Menu item not found' });
    }
    fastCache.invalidateTags('menu', 'dashboard');
    res.status(200).json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete menu item
// @route   DELETE /api/menu/:id
// @access  Private
exports.deleteMenuItem = async (req, res, next) => {
  try {
    const item = await MenuItem.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Menu item not found' });
    }
    fastCache.invalidateTags('menu', 'dashboard');
    res.status(200).json({ success: true, message: 'Menu item removed' });
  } catch (err) {
    next(err);
  }
};
