const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));

// Custom middleware
const logger = (req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
};

const authenticate = (req, res, next) => {
  const token = req.headers.authorization;
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  // Simple token validation (in real apps, use JWT)
  if (token !== 'Bearer valid-token') {
    return res.status(401).json({ error: 'Invalid token' });
  }
  
  req.user = { id: 1, name: 'John Doe' };
  next();
};

const validateUser = (req, res, next) => {
  const { name, email, age } = req.body;
  
  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }
  
  if (age && (age < 0 || age > 120)) {
    return res.status(400).json({ error: 'Age must be between 0 and 120' });
  }
  
  next();
};

// Apply middleware
app.use(logger);

// Routes
app.get('/', (req, res) => {
  res.json({
    message: 'Advanced Express.js Server',
    version: '1.0.0',
    endpoints: {
      public: {
        users: 'GET /api/users',
        search: 'GET /api/search?q=query'
      },
      protected: {
        profile: 'GET /api/profile (requires auth)',
        createUser: 'POST /api/users (requires auth)'
      }
    }
  });
});

// Public routes
app.get('/api/users', (req, res) => {
  const users = [
    { id: 1, name: 'John Doe', email: 'john@example.com', age: 30 },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 25 },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', age: 35 }
  ];
  
  // Filter by age if provided
  const { age } = req.query;
  if (age) {
    const filteredUsers = users.filter(user => user.age >= parseInt(age));
    return res.json(filteredUsers);
  }
  
  res.json(users);
});

app.get('/api/search', (req, res) => {
  const { q, page = 1, limit = 10 } = req.query;
  
  if (!q) {
    return res.status(400).json({ error: 'Search query is required' });
  }
  
  // Simulate search results
  const results = [
    { id: 1, title: `Result 1 for ${q}`, content: 'Some content...' },
    { id: 2, title: `Result 2 for ${q}`, content: 'More content...' }
  ];
  
  res.json({
    query: q,
    page: parseInt(page),
    limit: parseInt(limit),
    total: results.length,
    results
  });
});

// Protected routes
app.get('/api/profile', authenticate, (req, res) => {
  res.json({
    message: 'Protected profile data',
    user: req.user,
    data: {
      email: 'john@example.com',
      preferences: {
        theme: 'dark',
        notifications: true
      }
    }
  });
});

app.post('/api/users', authenticate, validateUser, (req, res) => {
  const { name, email, age } = req.body;
  
  const newUser = {
    id: Date.now(),
    name,
    email,
    age: age || null,
    createdAt: new Date().toISOString(),
    createdBy: req.user.id
  };
  
  res.status(201).json(newUser);
});

// File upload example (simulated)
app.post('/api/upload', authenticate, (req, res) => {
  // In real apps, use multer for file uploads
  res.json({
    message: 'File upload endpoint',
    note: 'Use multer middleware for actual file uploads'
  });
});

// Route with multiple parameters
app.get('/api/users/:userId/posts/:postId', (req, res) => {
  const { userId, postId } = req.params;
  
  res.json({
    userId,
    postId,
    post: {
      title: `Post ${postId} by user ${userId}`,
      content: 'This is a sample post content...'
    }
  });
});

// Async route example
app.get('/api/async-data', async (req, res) => {
  try {
    // Simulate async operation
    const data = await new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          message: 'Async data loaded successfully',
          timestamp: new Date().toISOString()
        });
      }, 1000);
    });
    
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  
  // Don't leak error details in production
  const isDevelopment = process.env.NODE_ENV === 'development';
  
  res.status(500).json({
    error: 'Something went wrong!',
    message: isDevelopment ? err.message : 'Internal server error',
    ...(isDevelopment && { stack: err.stack })
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found',
    path: req.url,
    method: req.method
  });
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully');
  process.exit(0);
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Advanced Express.js Server running on http://localhost:${PORT}`);
  console.log(`📖 API Documentation available at http://localhost:${PORT}`);
  console.log(`🔒 Protected routes require Authorization header: Bearer valid-token`);
});

module.exports = app; 