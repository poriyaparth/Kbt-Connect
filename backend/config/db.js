/**
 * db.js — MongoDB Connection
 *
 * This file handles connecting to MongoDB using Mongoose.
 * It reads the connection string from the MONGO_URI environment variable.
 * If the connection fails, the server process exits with an error.
 */

const mongoose = require('mongoose');

/**
 * connectDB — Connects to MongoDB
 * @returns {Promise<void>}
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
