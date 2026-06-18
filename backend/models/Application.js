/**
 * Application.js — Application Model (Mongoose Schema)
 *
 * This model represents a student's application to a company.
 * It links a student (User) to a company (Company) and tracks the application status.
 * A compound index on studentId + companyId prevents duplicate applications.
 */

const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema(
  {
    // Reference to the student who applied (links to User model)
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Student ID is required'],
    },

    // Reference to the company applied to (links to Company model)
    companyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Company',
      required: [true, 'Company ID is required'],
    },

    // Current status of the application
    status: {
      type: String,
      enum: ['Applied', 'Under Review', 'Selected', 'Rejected'],
      default: 'Applied',
    },

    // Date when the student submitted the application
    appliedDate: {
      type: Date,
      default: Date.now,
    },
  },
  {
    // Automatically add createdAt and updatedAt timestamps
    timestamps: true,
  }
);

/**
 * Compound unique index — prevents a student from applying
 * to the same company more than once.
 */
applicationSchema.index({ studentId: 1, companyId: 1 }, { unique: true });

module.exports = mongoose.model('Application', applicationSchema);
