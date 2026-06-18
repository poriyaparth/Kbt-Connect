/**
 * Company.js — Company Model (Mongoose Schema)
 *
 * This model represents a company/job posting in the placement system.
 * Admins create company entries with details like package, eligibility,
 * location, and application deadline. Students can browse and apply to these.
 */

const mongoose = require('mongoose');

const companySchema = new mongoose.Schema(
  {
    // Name of the company (e.g., "TCS", "Infosys", "Google")
    companyName: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
    },

    // Job role being offered (e.g., "Software Engineer", "Data Analyst")
    role: {
      type: String,
      required: [true, 'Job role is required'],
      trim: true,
    },

    // Annual salary package in LPA (Lakhs Per Annum)
    package: {
      type: Number,
      required: [true, 'Package is required'],
      min: [0, 'Package cannot be negative'],
    },

    // Minimum CGPA required to apply
    eligibilityCgpa: {
      type: Number,
      required: [true, 'Eligibility CGPA is required'],
      min: 0,
      max: 10,
    },

    // Detailed description of the job role and company
    description: {
      type: String,
      required: [true, 'Description is required'],
    },

    // Job location (e.g., "Mumbai", "Bangalore", "Remote")
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
    },

    // Last date to apply — applications close after this date
    lastDate: {
      type: Date,
      required: [true, 'Last date to apply is required'],
    },

    // Company Logo URL (stored in Cloudinary)
    logo: {
      type: String,
      default: '',
    },
  },
  {
    // Automatically add createdAt and updatedAt timestamps
    timestamps: true,
  }
);

module.exports = mongoose.model('Company', companySchema);
