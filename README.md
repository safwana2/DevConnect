# Express.js Tutorials & Examples

Welcome to the Express.js learning hub! This repository contains comprehensive tutorials and practical examples to help you master Express.js development.

## 📚 What's Included

### 1. **Complete Tutorial Guide** (`express-tutorial.md`)
- Comprehensive Express.js documentation
- Step-by-step examples
- Best practices and security guidelines
- Project structure recommendations

### 2. **Practical Examples**

#### Basic Server (`examples/basic-server.js`)
- Simple Express.js server setup
- Basic routing examples
- Request/response handling
- Error handling

#### Advanced Server (`examples/advanced-server.js`)
- Custom middleware implementation
- Authentication examples
- Input validation
- Async route handling
- Graceful shutdown

#### REST API (`examples/rest-api-example.js`)
- Complete CRUD operations
- Pagination and sorting
- Data validation
- Relationship handling (users and posts)

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation
```bash
# Clone or download this repository
cd DevConnect

# Install dependencies
npm install
```

### Running the Examples

#### 1. Basic Server
```bash
npm start
# or
npm run dev
# or
node examples/basic-server.js
```

#### 2. Advanced Server
```bash
npm run advanced
# or
node examples/advanced-server.js
```

#### 3. REST API Example
```bash
npm run rest-api
# or
node examples/rest-api-example.js
```

## 🌐 Testing the APIs

Once you start any server, you can test the endpoints using:

### Basic Server (Port 3000)
```bash
# Get all users
curl http://localhost:3000/api/users

# Get specific user
curl http://localhost:3000/api/users/1

# Create new user
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@example.com"}'

# Search
curl http://localhost:3000/api/search?q=john
```

### Advanced Server (Port 3000)
```bash
# Public endpoints
curl http://localhost:3000/api/users

# Protected endpoints (requires auth token)
curl http://localhost:3000/api/profile \
  -H "Authorization: Bearer valid-token"

# Create user (requires auth)
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer valid-token" \
  -d '{"name":"Bob","email":"bob@example.com","age":30}'
```

### REST API (Port 3000)
```bash
# Get all users with pagination
curl http://localhost:3000/api/users?page=1&limit=5

# Get all posts
curl http://localhost:3000/api/posts

# Create a post
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -d '{"title":"New Post","content":"Post content","userId":1}'

# Get posts by user
curl http://localhost:3000/api/users/1/posts
```

## 🛠️ Using a REST Client

You can also use tools like:
- **Postman**
- **Insomnia**
- **Thunder Client** (VS Code extension)
- **cURL** (command line)

## 📖 Learning Path

### Beginner Level
1. Start with `express-tutorial.md` - Read the basics
2. Run `basic-server.js` - Understand fundamental concepts
3. Experiment with the endpoints
4. Modify the code to add new features

### Intermediate Level
1. Study `advanced-server.js` - Learn middleware and authentication
2. Implement your own custom middleware
3. Add database integration (MongoDB, PostgreSQL)
4. Implement JWT authentication

### Advanced Level
1. Build a complete REST API using `rest-api-example.js` as reference
2. Add input validation with libraries like `express-validator`
3. Implement file uploads with `multer`
4. Add testing with `Jest` or `Mocha`
5. Deploy to cloud platforms

## 🔧 Common Express.js Packages

```bash
# Core packages
npm install express
npm install cors
npm install helmet
npm install dotenv

# Database
npm install mongoose          # MongoDB
npm install pg               # PostgreSQL
npm install mysql2           # MySQL

# Authentication & Security
npm install bcryptjs
npm install jsonwebtoken
npm install express-rate-limit

# Validation & Parsing
npm install express-validator
npm install multer           # File uploads
npm install joi              # Schema validation

# Template Engines
npm install ejs
npm install pug
npm install handlebars

# Development
npm install nodemon          # Auto-restart on changes
npm install morgan           # HTTP request logger
```

## 📝 Project Structure

```
DevConnect/
├── express-tutorial.md          # Complete tutorial guide
├── examples/
│   ├── basic-server.js         # Basic Express.js server
│   ├── advanced-server.js      # Advanced features
│   └── rest-api-example.js     # Complete REST API
├── public/                     # Static files
├── models/                     # Database models
├── routes/                     # Route handlers
├── middleware/                 # Custom middleware
├── controllers/                # Business logic
├── config/                     # Configuration files
├── package.json
└── README.md
```

## 🎯 Next Steps

1. **Build Your Own API**: Use these examples as templates
2. **Add Database**: Integrate MongoDB or PostgreSQL
3. **Authentication**: Implement JWT or session-based auth
4. **Testing**: Write unit and integration tests
5. **Deployment**: Deploy to Heroku, Vercel, or AWS
6. **Documentation**: Use Swagger/OpenAPI for API docs

## 🔗 Additional Resources

- [Express.js Official Documentation](https://expressjs.com/)
- [Express.js GitHub Repository](https://github.com/expressjs/express)
- [MDN Express/Node.js Tutorial](https://developer.mozilla.org/en-US/docs/Learn/Server-side/Express_Nodejs)
- [Express.js Security Best Practices](https://expressjs.com/en/advanced/best-practices-security.html)

## 🤝 Contributing

Feel free to:
- Add more examples
- Improve existing code
- Fix bugs
- Add new features
- Update documentation

## 📄 License

This project is open source and available under the [ISC License](LICENSE).

---

Happy coding! 🚀 