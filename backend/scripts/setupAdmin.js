const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const User = require('../models/User');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const setupAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');

    const adminUsername = 'admin';
    const adminPassword = 'adminpassword123'; // Temporary password

    // Check if admin already exists
    const existingAdmin = await User.findOne({ username: adminUsername });
    if (existingAdmin) {
      console.log('Admin user already exists. Resetting password...');
      existingAdmin.password = adminPassword;
      await existingAdmin.save();
      console.log('Password reset to:', adminPassword);
      process.exit(0);
    }

    const admin = await User.create({
      name: 'Admin',
      username: adminUsername,
      password: adminPassword,
      role: 'admin' // Ensure role is admin
    });

    console.log('Admin user created successfully!');
    console.log('Username:', adminUsername);
    console.log('Password:', adminPassword);
    
    process.exit(0);
  } catch (error) {
    console.error('Error creating admin:', error);
    process.exit(1);
  }
};

setupAdmin();
