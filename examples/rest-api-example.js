const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// In-memory data store (replace with database in production)
let users = [
  { id: 1, name: 'John Doe', email: 'john@example.com', age: 30, createdAt: '2024-01-01' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 25, createdAt: '2024-01-02' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', age: 35, createdAt: '2024-01-03' }
];

let posts = [
  { id: 1, userId: 1, title: 'First Post', content: 'This is my first post', createdAt: '2024-01-01' },
  { id: 2, userId: 1, title: 'Second Post', content: 'This is my second post', createdAt: '2024-01-02' },
  { id: 3, userId: 2, title: 'Hello World', content: 'Hello from Jane!', createdAt: '2024-01-03' }
];

// Helper functions
const generateId = () => Date.now();
const findUserById = (id) => users.find(user => user.id === parseInt(id));
const findPostById = (id) => posts.find(post => post.id === parseInt(id));

// Validation middleware
const validateUser = (req, res, next) => {
  const { name, email, age } = req.body;
  
  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }
  
  if (age && (age < 0 || age > 120)) {
    return res.status(400).json({ error: 'Age must be between 0 and 120' });
  }
  
  // Check if email already exists
  const existingUser = users.find(user => user.email === email);
  if (existingUser) {
    return res.status(400).json({ error: 'Email already exists' });
  }
  
  next();
};

const validatePost = (req, res, next) => {
  const { title, content, userId } = req.body;
  
  if (!title || !content || !userId) {
    return res.status(400).json({ error: 'Title, content, and userId are required' });
  }
  
  // Check if user exists
  const user = findUserById(userId);
  if (!user) {
    return res.status(400).json({ error: 'User not found' });
  }
  
  next();
};

// Routes

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'REST API Example',
    version: '1.0.0',
    endpoints: {
      users: {
        'GET /api/users': 'Get all users',
        'GET /api/users/:id': 'Get user by ID',
        'POST /api/users': 'Create new user',
        'PUT /api/users/:id': 'Update user',
        'DELETE /api/users/:id': 'Delete user'
      },
      posts: {
        'GET /api/posts': 'Get all posts',
        'GET /api/posts/:id': 'Get post by ID',
        'POST /api/posts': 'Create new post',
        'PUT /api/posts/:id': 'Update post',
        'DELETE /api/posts/:id': 'Delete post',
        'GET /api/users/:id/posts': 'Get posts by user'
      }
    }
  });
});

// User Routes

// GET all users
app.get('/api/users', (req, res) => {
  const { page = 1, limit = 10, sort = 'id', order = 'asc' } = req.query;
  
  let filteredUsers = [...users];
  
  // Sorting
  filteredUsers.sort((a, b) => {
    if (order === 'desc') {
      return b[sort] > a[sort] ? 1 : -1;
    }
    return a[sort] > b[sort] ? 1 : -1;
  });
  
  // Pagination
  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;
  const paginatedUsers = filteredUsers.slice(startIndex, endIndex);
  
  res.json({
    users: paginatedUsers,
    pagination: {
      currentPage: parseInt(page),
      totalPages: Math.ceil(users.length / limit),
      totalUsers: users.length,
      hasNext: endIndex < users.length,
      hasPrev: page > 1
    }
  });
});

// GET user by ID
app.get('/api/users/:id', (req, res) => {
  const user = findUserById(req.params.id);
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  res.json(user);
});

// POST create user
app.post('/api/users', validateUser, (req, res) => {
  const { name, email, age } = req.body;
  
  const newUser = {
    id: generateId(),
    name,
    email,
    age: age || null,
    createdAt: new Date().toISOString().split('T')[0]
  };
  
  users.push(newUser);
  res.status(201).json(newUser);
});

// PUT update user
app.put('/api/users/:id', validateUser, (req, res) => {
  const userId = parseInt(req.params.id);
  const userIndex = users.findIndex(user => user.id === userId);
  
  if (userIndex === -1) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  const { name, email, age } = req.body;
  
  users[userIndex] = {
    ...users[userIndex],
    name,
    email,
    age: age || null
  };
  
  res.json(users[userIndex]);
});

// DELETE user
app.delete('/api/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const userIndex = users.findIndex(user => user.id === userId);
  
  if (userIndex === -1) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  // Remove user's posts
  posts = posts.filter(post => post.userId !== userId);
  
  // Remove user
  const deletedUser = users.splice(userIndex, 1)[0];
  
  res.json({ message: 'User deleted successfully', user: deletedUser });
});

// Post Routes

// GET all posts
app.get('/api/posts', (req, res) => {
  const { page = 1, limit = 10, userId } = req.query;
  
  let filteredPosts = [...posts];
  
  // Filter by user if provided
  if (userId) {
    filteredPosts = filteredPosts.filter(post => post.userId === parseInt(userId));
  }
  
  // Pagination
  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;
  const paginatedPosts = filteredPosts.slice(startIndex, endIndex);
  
  res.json({
    posts: paginatedPosts,
    pagination: {
      currentPage: parseInt(page),
      totalPages: Math.ceil(filteredPosts.length / limit),
      totalPosts: filteredPosts.length,
      hasNext: endIndex < filteredPosts.length,
      hasPrev: page > 1
    }
  });
});

// GET post by ID
app.get('/api/posts/:id', (req, res) => {
  const post = findPostById(req.params.id);
  
  if (!post) {
    return res.status(404).json({ error: 'Post not found' });
  }
  
  res.json(post);
});

// POST create post
app.post('/api/posts', validatePost, (req, res) => {
  const { title, content, userId } = req.body;
  
  const newPost = {
    id: generateId(),
    userId: parseInt(userId),
    title,
    content,
    createdAt: new Date().toISOString().split('T')[0]
  };
  
  posts.push(newPost);
  res.status(201).json(newPost);
});

// PUT update post
app.put('/api/posts/:id', validatePost, (req, res) => {
  const postId = parseInt(req.params.id);
  const postIndex = posts.findIndex(post => post.id === postId);
  
  if (postIndex === -1) {
    return res.status(404).json({ error: 'Post not found' });
  }
  
  const { title, content, userId } = req.body;
  
  posts[postIndex] = {
    ...posts[postIndex],
    title,
    content,
    userId: parseInt(userId)
  };
  
  res.json(posts[postIndex]);
});

// DELETE post
app.delete('/api/posts/:id', (req, res) => {
  const postId = parseInt(req.params.id);
  const postIndex = posts.findIndex(post => post.id === postId);
  
  if (postIndex === -1) {
    return res.status(404).json({ error: 'Post not found' });
  }
  
  const deletedPost = posts.splice(postIndex, 1)[0];
  
  res.json({ message: 'Post deleted successfully', post: deletedPost });
});

// GET posts by user
app.get('/api/users/:id/posts', (req, res) => {
  const userId = parseInt(req.params.id);
  const user = findUserById(userId);
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  const userPosts = posts.filter(post => post.userId === userId);
  
  res.json({
    user,
    posts: userPosts,
    totalPosts: userPosts.length
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 REST API Server running on http://localhost:${PORT}`);
  console.log(`📖 API Documentation available at http://localhost:${PORT}`);
  console.log(`👥 Sample data: ${users.length} users, ${posts.length} posts`);
});

module.exports = app; 