/**
 * uploadMiddleware.js — Multer File Upload Configuration
 *
 * This middleware configures multer to handle file uploads (specifically resumes).
 * - Files are stored in the /uploads directory
 * - Only PDF and DOC/DOCX files are accepted
 * - Maximum file size is 5MB
 * - Filenames include a timestamp to avoid conflicts
 */

const multer = require('multer');
const path = require('path');

/**
 * Storage configuration — where and how to save uploaded files
 */
const storage = multer.diskStorage({
  // Set the destination folder for uploads
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '..', 'uploads'));
  },

  // Create a unique filename: userId-timestamp-originalname
  filename: function (req, file, cb) {
    const uniqueName = `${req.user._id}-${Date.now()}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  },
});

/**
 * File filter — only accept PDF and DOC/DOCX files
 */
const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  ];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true); // Accept the file
  } else {
    cb(new Error('Only PDF and DOC/DOCX files are allowed'), false);
  }
};

/**
 * Upload middleware — configured multer instance
 * - Single file upload with field name 'resume'
 * - Max file size: 5MB
 */
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB in bytes
  },
});

module.exports = upload;
