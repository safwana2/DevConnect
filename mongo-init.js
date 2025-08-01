// MongoDB initialization script
db = db.getSiblingDB('devconnect');

// Create users collection
db.createCollection('users');

// Create indexes for better performance
db.users.createIndex({ "email": 1 }, { unique: true });
db.users.createIndex({ "name": 1 });

// Insert sample user (optional)
db.users.insertOne({
    name: "admin",
    email: "admin@devconnect.com",
    password: "admin123",
    createdAt: new Date(),
    role: "admin"
});

print('DevConnect database initialized successfully!');
print('Sample admin user created: admin@devconnect.com / admin123'); 