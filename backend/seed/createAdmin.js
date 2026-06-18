/**
 * createAdmin.js — Admin Seed Script
 *
 * This script creates an admin user directly in the database.
 * Run it once to set up the admin account for testing.
 *
 * Usage: npm run seed
 *    or: node seed/createAdmin.js
 *
 * Default credentials:
 *   Email:    admin@kbtconnect.com
 *   Password: admin123
 */

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

// Load environment variables from the backend .env file
dotenv.config({ path: path.join(__dirname, '..', '.env') });

const User = require('../models/User');

/**
 * seedAdmin — Creates an admin user in the database
 *
 * Steps:
 * 1. Connect to MongoDB
 * 2. Check if an admin already exists
 * 3. If not, create one with the default credentials
 * 4. Disconnect and exit
 */
const seedAdmin = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Check if an admin already exists
    const existingAdmin = await User.findOne({ role: 'admin' });
    if (existingAdmin) {
      console.log('⚠️  Admin user already exists:');
      console.log(`   Email: ${existingAdmin.email}`);
      console.log('   Skipping seed.');
      await mongoose.disconnect();
      process.exit(0);
    }

    // Create the admin user
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@kbtconnect.com',
      password: 'admin123',
      role: 'admin',
    });

    console.log('✅ Admin user created successfully!');
    console.log(`   Name:     ${admin.name}`);
    console.log(`   Email:    ${admin.email}`);
    console.log(`   Password: admin123`);
    console.log(`   Role:     ${admin.role}`);

    await mongoose.disconnect();
    console.log('✅ Disconnected from MongoDB');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error.message);
    await mongoose.disconnect();
    process.exit(1);
  }
};

seedAdmin();
