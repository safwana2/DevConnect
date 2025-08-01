# MongoDB Local Setup Guide

## 🚀 Quick Setup for Windows

### Step 1: Install MongoDB Community Server

1. **Download MongoDB**
   - Go to [MongoDB Download Center](https://www.mongodb.com/try/download/community)
   - Select "Windows" and "msi" package
   - Download the installer

2. **Install MongoDB**
   - Run the downloaded `.msi` file
   - Follow the installation wizard
   - Choose "Complete" installation
   - Install MongoDB Compass (GUI tool) when prompted

3. **Verify Installation**
   ```bash
   # Check if MongoDB service is running
   net start MongoDB
   ```

### Step 2: Install Node.js Dependencies

```bash
# Install required packages
npm install mongoose dotenv
```

### Step 3: Create Environment File

Create a `.env` file in your project root:
```env
MONGO_URI=mongodb://localhost:27017/devconnect
PORT=3000
NODE_ENV=development
```

### Step 4: Test Your Connection

1. **Start your server:**
   ```bash
   npm run app
   ```

2. **You should see:**
   ```
   🚀 Server is running on port 3000
   📊 MongoDB: mongodb://localhost:27017/devconnect
   ✅ MongoDB Connected: localhost
   📊 Database: devconnect
   🟢 Mongoose connected to MongoDB
   ```

## 🔧 Troubleshooting

### If MongoDB won't start:

1. **Check if MongoDB service is running:**
   ```bash
   net start MongoDB
   ```

2. **If service doesn't exist:**
   - Open Services (services.msc)
   - Look for "MongoDB" service
   - Start it manually

3. **If MongoDB isn't installed as a service:**
   ```bash
   # Navigate to MongoDB bin directory (usually)
   cd "C:\Program Files\MongoDB\Server\6.0\bin"
   
   # Start MongoDB manually
   mongod --dbpath="C:\data\db"
   ```

### If connection fails:

1. **Check if MongoDB is running on port 27017:**
   ```bash
   netstat -ano | findstr :27017
   ```

2. **Test MongoDB connection:**
   ```bash
   # Open MongoDB shell
   mongosh
   
   # Or if that doesn't work:
   mongo
   ```

## 🛠️ Using MongoDB Compass (GUI)

1. **Open MongoDB Compass**
2. **Connect to:** `mongodb://localhost:27017`
3. **Browse your database:**
   - Database: `devconnect`
   - Collection: `users`

## 📝 Test Your API

### Create a user:
```bash
curl -X POST http://localhost:3000/user \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "name=John&email=john@example.com&password=password123"
```

### Get all users:
```bash
curl http://localhost:3000/api/users
```

## 🎯 Next Steps

1. **Add password hashing** with bcryptjs
2. **Add user authentication** with JWT
3. **Add input validation**
4. **Create more models** (posts, comments, etc.)

---

**Need help?** Check the MongoDB documentation or ask for assistance! 