const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config();

const createUser = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb+srv://cjtajanlangit123_db_user:Password1@cluster0.ou2uuel.mongodb.net/taskmanager');
    console.log('Connected to database');

    // Create a test user
    const userData = {
      username: 'user1',
      email: 'user1@example.com',
      password: 'password1'
    };

    // Check if user already exists
    const existingUser = await User.findOne({ 
      $or: [
        { email: userData.email },
        { username: userData.username }
      ]
    });

    if (existingUser) {
      console.log('User already exists with this email or username');
      process.exit(0);
    }

    // Create new user
    const user = await User.create(userData);
    console.log('User created successfully:');
    console.log('Username:', user.username);
    console.log('Email:', user.email);
    console.log('ID:', user._id);
    console.log('\nYou can now login with:');
    console.log('Email: user1@example.com');
    console.log('Password: password1');

  } catch (error) {
    console.error('Error creating user:', error.message);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
};

createUser();
