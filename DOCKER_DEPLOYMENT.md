# Docker Deployment Guide for DevConnect

This guide will help you deploy your DevConnect application using Docker and Docker Compose.

## 🐳 Prerequisites

- Docker installed on your system
- Docker Compose installed
- Git (to clone the repository)

## 🚀 Quick Start

### 1. Build and Run with Docker Compose

```bash
# Clone the repository (if not already done)
git clone <your-repo-url>
cd DevConnect

# Build and start all services
docker-compose up --build

# Or run in detached mode
docker-compose up -d --build
```

### 2. Access Your Application

- **DevConnect App**: http://localhost:3000
- **MongoDB Compass**: http://localhost:8081
- **MongoDB Database**: localhost:27017

### 3. Default Credentials

- **MongoDB Admin**: admin / password123
- **Sample User**: admin@devconnect.com / admin123

## 🔧 Manual Docker Commands

### Build the Docker Image

```bash
# Build the application image
docker build -t devconnect-app .

# View built images
docker images
```

### Run Individual Containers

```bash
# Run MongoDB
docker run -d \
  --name mongodb \
  -p 27017:27017 \
  -e MONGO_INITDB_ROOT_USERNAME=admin \
  -e MONGO_INITDB_ROOT_PASSWORD=password123 \
  mongo:7.0

# Run the application
docker run -d \
  --name devconnect-app \
  -p 3000:3000 \
  -e MONGO_URI=mongodb://admin:password123@host.docker.internal:27017/devconnect?authSource=admin \
  devconnect-app
```

## 📁 Docker Files Explained

### Dockerfile
- Uses Node.js 18 Alpine for smaller image size
- Installs production dependencies only
- Creates non-root user for security
- Includes health check
- Exposes port 3000

### docker-compose.yml
- **mongodb**: MongoDB database service
- **app**: Your DevConnect application
- **mongo-compass**: Web-based MongoDB management tool
- **volumes**: Persistent data storage
- **networks**: Internal communication

### .dockerignore
- Excludes unnecessary files from build context
- Reduces image size and build time
- Improves security by not copying sensitive files

## 🔍 Useful Docker Commands

```bash
# View running containers
docker ps

# View logs
docker-compose logs app
docker-compose logs mongodb

# Stop services
docker-compose down

# Stop and remove volumes
docker-compose down -v

# Rebuild and restart
docker-compose up --build --force-recreate

# Access container shell
docker exec -it devconnect-app sh
docker exec -it devconnect-mongodb mongosh

# View container resources
docker stats
```

## 🛠️ Development with Docker

### Development Mode

```bash
# Run with volume mounting for live code changes
docker-compose -f docker-compose.dev.yml up
```

### Environment Variables

Create a `.env` file for custom configuration:

```env
MONGO_URI=mongodb://admin:password123@mongodb:27017/devconnect?authSource=admin
NODE_ENV=production
PORT=3000
```

## 🔒 Security Considerations

1. **Change default passwords** in production
2. **Use secrets management** for sensitive data
3. **Enable MongoDB authentication**
4. **Use HTTPS** in production
5. **Regular security updates**

## 📊 Monitoring

### Health Checks
- Application health check: `curl http://localhost:3000/`
- MongoDB health: Check container logs

### Logs
```bash
# View all logs
docker-compose logs

# Follow logs in real-time
docker-compose logs -f app

# View specific service logs
docker-compose logs mongodb
```

## 🚀 Production Deployment

### 1. Update Environment Variables
```bash
# Create production .env file
cp .env.example .env.prod
# Edit with production values
```

### 2. Use Production Docker Compose
```bash
docker-compose -f docker-compose.prod.yml up -d
```

### 3. Set Up Reverse Proxy (Nginx)
```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## 🔧 Troubleshooting

### Common Issues

1. **Port already in use**
   ```bash
   # Check what's using the port
   lsof -i :3000
   # Kill the process or change port
   ```

2. **MongoDB connection failed**
   ```bash
   # Check MongoDB logs
   docker-compose logs mongodb
   # Ensure MongoDB is running
   docker ps | grep mongodb
   ```

3. **Permission denied**
   ```bash
   # Fix file permissions
   sudo chown -R $USER:$USER .
   ```

### Debug Commands

```bash
# Check container status
docker-compose ps

# View detailed container info
docker inspect devconnect-app

# Check network connectivity
docker network ls
docker network inspect devconnect_devconnect-network
```

## 📚 Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [MongoDB Docker Image](https://hub.docker.com/_/mongo)
- [Node.js Docker Image](https://hub.docker.com/_/node)

---

Happy containerizing! 🐳 