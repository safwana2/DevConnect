const express = require('express');
const connectDB = require('../config/database');
const User = require('../models/User');

// Load environment variables
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes

// GET - Get all users
app.get('/api/users', async (req, res) => {
  try {
    const { page = 1, limit = 10, sort = 'createdAt', order = 'desc' } = req.query;
    
    const options = {
      page: parseInt(page),
      limit: parseInt(limit),
      sort: { [sort]: order === 'desc' ? -1 : 1 }
    };

    const users = await User.find({ isActive: true })
      .sort(options.sort)
      .limit(options.limit)
      .skip((options.page - 1) * options.limit)
      .select('-password'); // Exclude password field

    const total = await User.countDocuments({ isActive: true });

    res.json({
      users,
      pagination: {
        currentPage: options.page,
        totalPages: Math.ceil(total / options.limit),
        totalUsers: total,
        hasNext: options.page * options.limit < total,
        hasPrev: options.page > 1
      }
    });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// GET - Get user by ID
app.get('/api/users/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json(user);
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

// POST - Create new user
app.post('/api/users', async (req, res) => {
  try {
    const { name, email, password, age, bio, skills, socialLinks } = req.body;
    
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'User with this email already exists' });
    }
    
    // Create new user
    const user = new User({
      name,
      email,
      password, // In production, hash this password!
      age,
      bio,
      skills,
      socialLinks
    });
    
    await user.save();
    
    // Return user without password
    const userResponse = user.getPublicProfile();
    
    res.status(201).json({
      message: 'User created successfully',
      user: userResponse
    });
  } catch (error) {
    console.error('Error creating user:', error);
    
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ error: 'Validation failed', details: errors });
    }
    
    res.status(500).json({ error: 'Failed to create user' });
  }
});

// PUT - Update user
app.put('/api/users/:id', async (req, res) => {
  try {
    const { name, email, age, bio, skills, socialLinks } = req.body;
    
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    // Update fields
    if (name) user.name = name;
    if (email) user.email = email;
    if (age) user.age = age;
    if (bio) user.bio = bio;
    if (skills) user.skills = skills;
    if (socialLinks) user.socialLinks = socialLinks;
    
    await user.save();
    
    const userResponse = user.getPublicProfile();
    
    res.json({
      message: 'User updated successfully',
      user: userResponse
    });
  } catch (error) {
    console.error('Error updating user:', error);
    
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ error: 'Validation failed', details: errors });
    }
    
    res.status(500).json({ error: 'Failed to update user' });
  }
});

// DELETE - Delete user (soft delete)
app.delete('/api/users/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    // Soft delete - set isActive to false
    user.isActive = false;
    await user.save();
    
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

// GET - Search users
app.get('/api/users/search/:query', async (req, res) => {
  try {
    const { query } = req.params;
    const { page = 1, limit = 10 } = req.query;
    
    const searchRegex = new RegExp(query, 'i');
    
    const users = await User.find({
      $and: [
        { isActive: true },
        {
          $or: [
            { name: searchRegex },
            { email: searchRegex },
            { bio: searchRegex },
            { skills: searchRegex }
          ]
        }
      ]
    })
    .select('-password')
    .limit(parseInt(limit))
    .skip((parseInt(page) - 1) * parseInt(limit));
    
    res.json({
      users,
      query,
      total: users.length
    });
  } catch (error) {
    console.error('Error searching users:', error);
    res.status(500).json({ error: 'Failed to search users' });
  }
});

// GET - Get users by skill
app.get('/api/users/skill/:skill', async (req, res) => {
  try {
    const { skill } = req.params;
    const { page = 1, limit = 10 } = req.query;
    
    const users = await User.find({
      isActive: true,
      skills: { $in: [new RegExp(skill, 'i')] }
    })
    .select('-password')
    .limit(parseInt(limit))
    .skip((parseInt(page) - 1) * parseInt(limit));
    
    res.json({
      users,
      skill,
      total: users.length
    });
  } catch (error) {
    console.error('Error fetching users by skill:', error);
    res.status(500).json({ error: 'Failed to fetch users by skill' });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(500).json({
    error: 'Something went wrong!',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`🚀 MongoDB Example Server running on http://localhost:${PORT}`);
  console.log(`📊 Database: ${process.env.MONGO_URI || 'mongodb://localhost:27017/devconnect'}`);
  console.log('\n📝 Available endpoints:');
  console.log('GET  /api/users - Get all users');
  console.log('GET  /api/users/:id - Get user by ID');
  console.log('POST /api/users - Create new user');
  console.log('PUT  /api/users/:id - Update user');
  console.log('DELETE /api/users/:id - Delete user');
  console.log('GET  /api/users/search/:query - Search users');
  console.log('GET  /api/users/skill/:skill - Get users by skill');
});

module.exports = app; 