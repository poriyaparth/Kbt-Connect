/**
 * imageUploadMiddleware.js — Image Upload Configuration
 *
 * This middleware uses Multer with memory storage to temporarily hold
 * uploaded images in memory so they can be streamed directly to Cloudinary.
 */

const multer = require('multer');

// Use memory storage
const storage = multer.memoryStorage();

/**
 * File filter — only accept image files
 */
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Only image files are allowed'), false);
  }
};

const uploadImage = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
});

module.exports = uploadImage;
