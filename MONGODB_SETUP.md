# MongoDB Setup Guide for DevConnect

This guide will help you set up MongoDB for your DevConnect project.

## 🚀 Quick Start

### Option 1: MongoDB Atlas (Cloud - Recommended)

1. **Create MongoDB Atlas Account**
   - Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
   - Sign up for a free account
   - Create a new cluster (free tier available)

2. **Get Connection String**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string

3. **Set Environment Variables**
   ```bash
   # Create a .env file in your project root
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/devconnect?retryWrites=true&w=majority
   ```

### Option 2: Local MongoDB Installation

#### Windows
1. **Download MongoDB Community Server**
   - Go to [MongoDB Download Center](https://www.mongodb.com/try/download/community)
   - Download the Windows installer
   - Run the installer and follow the setup wizard

2. **Start MongoDB Service**
   ```bash
   # MongoDB should start automatically as a Windows service
   # To check if it's running:
   net start MongoDB
   ```

3. **Set Environment Variables**
   ```bash
   # Create a .env file in your project root
   MONGO_URI=mongodb://localhost:27017/devconnect
   ```

#### macOS (using Homebrew)
```bash
# Install MongoDB
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB service
brew services start mongodb/brew/mongodb-community

# Set environment variables
echo "MONGO_URI=mongodb://localhost:27017/devconnect" > .env
```

#### Linux (Ubuntu/Debian)
```bash
# Import MongoDB public GPG key
wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -

# Create list file for MongoDB
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list

# Update package database
sudo apt-get update

# Install MongoDB
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod

# Enable MongoDB to start on boot
sudo systemctl enable mongod

# Set environment variables
echo "MONGO_URI=mongodb://localhost:27017/devconnect" > .env
```

## 📝 Environment Configuration

Create a `.env` file in your project root:

```env
# MongoDB Configuration
MONGO_URI=mongodb://localhost:27017/devconnect

# Alternative MongoDB Atlas connection
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/devconnect?retryWrites=true&w=majority

# Server Configuration
PORT=3000
NODE_ENV=development

# JWT Secret (for authentication)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

## 🔧 Testing Your Connection

### 1. Run the MongoDB Example
```bash
npm run mongodb
```

### 2. Test with cURL
```bash
# Create a user
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "age": 30,
    "bio": "Full-stack developer",
    "skills": ["JavaScript", "Node.js", "React"],
    "socialLinks": {
      "github": "https://github.com/johndoe",
      "linkedin": "https://linkedin.com/in/johndoe"
    }
  }'

# Get all users
curl http://localhost:3000/api/users

# Search users
curl http://localhost:3000/api/users/search/javascript

# Get users by skill
curl http://localhost:3000/api/users/skill/JavaScript
```

## 🛠️ MongoDB Compass (GUI Tool)

1. **Download MongoDB Compass**
   - Go to [MongoDB Compass](https://www.mongodb.com/try/download/compass)
   - Download and install

2. **Connect to Your Database**
   - Open MongoDB Compass
   - Enter your connection string
   - Click "Connect"

3. **Browse Your Data**
   - Navigate to the `devconnect` database
   - View the `users` collection
   - Add, edit, or delete documents

## 🔍 Troubleshooting

### Common Issues

1. **Connection Refused**
   ```bash
   # Check if MongoDB is running
   # Windows:
   net start MongoDB
   
   # macOS:
   brew services list | grep mongodb
   
   # Linux:
   sudo systemctl status mongod
   ```

2. **Authentication Failed**
   - Check your connection string
   - Verify username and password
   - Ensure IP whitelist includes your IP (for Atlas)

3. **Port Already in Use**
   ```bash
   # Check what's using port 27017
   netstat -ano | findstr :27017
   
   # Kill the process if needed
   taskkill /PID <process_id> /F
   ```

### Connection String Examples

```bash
# Local MongoDB
MONGO_URI=mongodb://localhost:27017/devconnect

# MongoDB Atlas
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/devconnect?retryWrites=true&w=majority

# MongoDB with authentication
MONGO_URI=mongodb://username:password@localhost:27017/devconnect?authSource=admin
```

## 📊 Database Structure

Your MongoDB database will have this structure:

```
devconnect/
├── users/
│   ├── _id: ObjectId
│   ├── name: String
│   ├── email: String (unique)
│   ├── password: String (hashed)
│   ├── age: Number
│   ├── bio: String
│   ├── profilePicture: String
│   ├── isActive: Boolean
│   ├── role: String (enum)
│   ├── skills: [String]
│   ├── socialLinks: Object
│   ├── createdAt: Date
│   └── updatedAt: Date
```

## 🚀 Next Steps

1. **Add Authentication**
   - Install bcryptjs: `npm install bcryptjs`
   - Hash passwords before saving
   - Add JWT authentication

2. **Add More Models**
   - Create Post model
   - Create Comment model
   - Add relationships between models

3. **Add Validation**
   - Install express-validator
   - Add input validation middleware

4. **Add Indexing**
   - Add database indexes for better performance
   - Monitor query performance

## 📚 Resources

- [MongoDB Documentation](https://docs.mongodb.com/)
- [Mongoose Documentation](https://mongoosejs.com/docs/)
- [MongoDB Atlas](https://www.mongodb.com/atlas)
- [MongoDB Compass](https://www.mongodb.com/try/download/compass)

---

Happy coding! 🚀 