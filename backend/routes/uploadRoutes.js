const express = require('express');
const fs = require('fs');
const router = express.Router();
const upload = require('../middleware/upload');
const { protect } = require('../middleware/auth');
const { cloudinary, isCloudinaryConfigured } = require('../config/cloudinary');

router.post('/', protect, upload.single('image'), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please upload an image file' });
    }

    // Use Cloudinary in production when credentials are provided
    if (isCloudinaryConfigured()) {
      cloudinary.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET
      });

      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: 'ginger-cafe',
        resource_type: 'image',
        transformation: [{ quality: 'auto', fetch_format: 'auto' }]
      });

      // Remove temporary local file after uploading to Cloudinary
      fs.unlink(req.file.path, () => {});

      return res.status(200).json({
        success: true,
        message: 'Image uploaded to Cloudinary successfully',
        url: result.secure_url,
        publicId: result.public_id,
        storage: 'cloudinary'
      });
    }

    // Fallback to local /uploads storage if Cloudinary env vars are not set
    const fileUrl = `/uploads/${req.file.filename}`;
    res.status(200).json({
      success: true,
      message: 'Image uploaded locally successfully',
      url: fileUrl,
      filename: req.file.filename,
      storage: 'local'
    });
  } catch (err) {
    if (req.file && req.file.path) {
      fs.unlink(req.file.path, () => {});
    }
    next(err);
  }
});

module.exports = router;
