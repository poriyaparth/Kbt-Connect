/**
 * User.js — User Model (Mongoose Schema)
 *
 * This model represents both Students and Admins in the system.
 * - Students have additional fields like PRN, department, year, CGPA, phone, resume.
 * - Admins only need name, email, password, and role.
 * - Passwords are automatically hashed before saving using bcrypt.
 * - The matchPassword method lets us compare a plain-text password with the stored hash.
 */

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    // Full name of the user
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },

    // Email address — must be unique across all users
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },

    // Password — stored as a bcrypt hash, never as plain text
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [6, 'Password must be at least 6 characters'],
    },

    // Role determines what the user can do in the system
    role: {
      type: String,
      enum: ['student', 'admin'],
      default: 'student',
    },

    // PRN (Permanent Registration Number) — unique ID for each student
    prn: {
      type: String,
      unique: true,
      sparse: true, // allows null values (admins don't have PRN)
      trim: true,
    },

    // Academic department (e.g., Computer Science, Mechanical, etc.)
    department: {
      type: String,
      trim: true,
    },

    // Current year of study (1, 2, 3, or 4)
    year: {
      type: Number,
      min: 1,
      max: 4,
    },

    // Cumulative Grade Point Average (0 to 10 scale)
    cgpa: {
      type: Number,
      min: 0,
      max: 10,
    },

    // Contact phone number
    phone: {
      type: String,
      trim: true,
    },

    // File path to the uploaded resume (optional)
    resume: {
      type: String,
      default: '',
    },
  },
  {
    // Automatically add createdAt and updatedAt timestamps
    timestamps: true,
  }
);

/**
 * Pre-save hook — Hash password before saving
 *
 * This runs automatically every time a user document is saved.
 * It only hashes the password if it has been modified (or is new),
 * so updating other fields won't re-hash an already-hashed password.
 */
userSchema.pre('save', async function (next) {
  // Skip hashing if password wasn't changed
  if (!this.isModified('password')) {
    return next();
  }

  // Generate a salt and hash the password
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

/**
 * matchPassword — Compare a plain-text password with the stored hash
 *
 * @param {string} enteredPassword - The plain-text password to check
 * @returns {Promise<boolean>} - true if passwords match, false otherwise
 */
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
