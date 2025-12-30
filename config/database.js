const mongoose = require('mongoose');
const User = require('../models/User');
const bcrypt = require('bcrypt');

/**
 * Initialize database with default admin user
 */
const initializeDatabase = async () => {
  try {
    // Check if admin exists
    const adminExists = await User.findOne({ role: 'admin' });
    
    if (!adminExists) {
      const adminUser = new User({
        fullName: process.env.ADMIN_NAME || 'Admin User',
        email: process.env.ADMIN_EMAIL || 'admin@example.com',
        password: process.env.ADMIN_PASSWORD || 'Admin@123',
        role: 'admin',
        status: 'active'
      });

      await adminUser.save();
      console.log('✅ Default admin user created');
      console.log(`   Email: ${adminUser.email}`);
    }
  } catch (error) {
    console.error('❌ Error initializing database:', error);
  }
};

/**
 * Connect to MongoDB
 */
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('✅ MongoDB connected successfully');
    
    // Initialize database with default data
    await initializeDatabase();
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

module.exports = connectDB;
