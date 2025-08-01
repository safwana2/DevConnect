# Express.js Complete Tutorial Guide

## Table of Contents
1. [Getting Started](#getting-started)
2. [Basic Server Setup](#basic-server-setup)
3. [Routing](#routing)
4. [Middleware](#middleware)
5. [Request & Response](#request--response)
6. [Static Files](#static-files)
7. [Template Engines](#template-engines)
8. [Database Integration](#database-integration)
9. [Error Handling](#error-handling)
10. [Best Practices](#best-practices)

## Getting Started

### Installation
```bash
npm install express
```

### Basic Server Setup
```javascript
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

## Routing

### Basic Routes
```javascript
// GET request
app.get('/users', (req, res) => {
  res.json({ message: 'Get all users' });
});

// POST request
app.post('/users', (req, res) => {
  res.json({ message: 'Create user', data: req.body });
});

// PUT request
app.put('/users/:id', (req, res) => {
  res.json({ message: `Update user ${req.params.id}` });
});

// DELETE request
app.delete('/users/:id', (req, res) => {
  res.json({ message: `Delete user ${req.params.id}` });
});
```

### Route Parameters
```javascript
app.get('/users/:id', (req, res) => {
  const userId = req.params.id;
  res.json({ userId });
});

// Multiple parameters
app.get('/users/:id/posts/:postId', (req, res) => {
  const { id, postId } = req.params;
  res.json({ userId: id, postId });
});
```

### Query Strings
```javascript
app.get('/search', (req, res) => {
  const { q, page, limit } = req.query;
  res.json({ 
    search: q, 
    page: page || 1, 
    limit: limit || 10 
  });
});
```

## Middleware

### Built-in Middleware
```javascript
// Parse JSON bodies
app.use(express.json());

// Parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use(express.static('public'));
```

### Custom Middleware
```javascript
// Logger middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url} - ${new Date().toISOString()}`);
  next();
});

// Authentication middleware
const authenticate = (req, res, next) => {
  const token = req.headers.authorization;
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  // Verify token logic here
  next();
};

// Use middleware on specific routes
app.get('/protected', authenticate, (req, res) => {
  res.json({ message: 'Protected route' });
});
```

## Request & Response

### Request Object
```javascript
app.post('/api/data', (req, res) => {
  // Request body
  console.log(req.body);
  
  // Request headers
  console.log(req.headers);
  
  // Request method
  console.log(req.method);
  
  // Request URL
  console.log(req.url);
  
  // Request query parameters
  console.log(req.query);
  
  // Request parameters
  console.log(req.params);
});
```

### Response Object
```javascript
app.get('/api/response-examples', (req, res) => {
  // Send JSON
  res.json({ message: 'JSON response' });
  
  // Send HTML
  res.send('<h1>HTML response</h1>');
  
  // Send status code
  res.status(404).json({ error: 'Not found' });
  
  // Redirect
  res.redirect('/new-page');
  
  // Set headers
  res.set('Content-Type', 'application/json');
});
```

## Static Files

```javascript
// Serve static files from 'public' directory
app.use(express.static('public'));

// Serve from multiple directories
app.use('/css', express.static('public/css'));
app.use('/js', express.static('public/js'));
app.use('/images', express.static('public/images'));
```

## Template Engines

### EJS Example
```bash
npm install ejs
```

```javascript
// Set view engine
app.set('view engine', 'ejs');
app.set('views', './views');

// Render template
app.get('/profile', (req, res) => {
  res.render('profile', { 
    name: 'John Doe', 
    email: 'john@example.com' 
  });
});
```

## Database Integration

### MongoDB with Mongoose
```bash
npm install mongoose
```

```javascript
const mongoose = require('mongoose');

// Connect to MongoDB
mongoose.connect('mongodb://localhost/myapp', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Define schema
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number
});

const User = mongoose.model('User', userSchema);

// API routes
app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/users', async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});
```

## Error Handling

### Global Error Handler
```javascript
// Error handling middleware (must be last)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    error: 'Something went wrong!',
    message: err.message 
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});
```

### Async Error Handling
```javascript
// Wrapper for async routes
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// Usage
app.get('/api/users', asyncHandler(async (req, res) => {
  const users = await User.find();
  res.json(users);
}));
```

## Best Practices

### 1. Project Structure
```
project/
├── node_modules/
├── public/
│   ├── css/
│   ├── js/
│   └── images/
├── views/
│   └── templates/
├── routes/
│   ├── users.js
│   └── posts.js
├── middleware/
│   └── auth.js
├── models/
│   └── User.js
├── controllers/
│   └── userController.js
├── config/
│   └── database.js
├── app.js
└── package.json
```

### 2. Route Organization
```javascript
// routes/users.js
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({ message: 'Get all users' });
});

router.post('/', (req, res) => {
  res.json({ message: 'Create user' });
});

module.exports = router;

// app.js
const userRoutes = require('./routes/users');
app.use('/api/users', userRoutes);
```

### 3. Environment Variables
```bash
npm install dotenv
```

```javascript
// .env
PORT=3000
MONGODB_URI=mongodb://localhost/myapp
JWT_SECRET=your-secret-key

// app.js
require('dotenv').config();
const PORT = process.env.PORT || 3000;
```

### 4. Security Best Practices
```javascript
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

// Security middleware
app.use(helmet());
app.use(cors());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);
```

## Common Packages

```bash
# Essential packages
npm install express
npm install mongoose
npm install dotenv
npm install cors
npm install helmet
npm install express-rate-limit
npm install bcryptjs
npm install jsonwebtoken
npm install express-validator
npm install multer
npm install ejs
```

## Next Steps

1. **Build a REST API**: Create a complete CRUD API
2. **Authentication**: Implement JWT authentication
3. **File Upload**: Handle file uploads with Multer
4. **Validation**: Add input validation
5. **Testing**: Write tests with Jest
6. **Deployment**: Deploy to Heroku, Vercel, or AWS

## Resources

- [Express.js Official Documentation](https://expressjs.com/)
- [Express.js GitHub Repository](https://github.com/expressjs/express)
- [Express.js Examples](https://github.com/expressjs/express/tree/master/examples)
- [MDN Express/Node.js Tutorial](https://developer.mozilla.org/en-US/docs/Learn/Server-side/Express_Nodejs)
- [Express.js Security Best Practices](https://expressjs.com/en/advanced/best-practices-security.html) 