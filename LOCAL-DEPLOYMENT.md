# 🚀 Local Deployment Guide - Star Wars Game

This guide provides multiple ways to deploy and run your Star Wars Arcade game locally for development and testing.

## 📋 Prerequisites

### Required Software
- **Node.js 18+** - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** - [Download here](https://git-scm.com/)

### Optional Software
- **Docker** - [Download here](https://docs.docker.com/get-docker/)
- **Docker Compose** - [Download here](https://docs.docker.com/compose/install/)

## 🎯 Quick Start Options

### Option 1: Using Deployment Scripts (Recommended)

#### For Linux/macOS:
```bash
# Make script executable
chmod +x deploy-local.sh

# Start development server
./deploy-local.sh

# Or specify mode
./deploy-local.sh dev      # Development server
./deploy-local.sh prod     # Production server
./deploy-local.sh docker   # Docker deployment
./deploy-local.sh compose  # Docker Compose deployment
```

#### For Windows (Command Prompt):
```cmd
# Start development server
deploy-local.bat

# Or specify mode
deploy-local.bat dev      # Development server
deploy-local.bat prod     # Production server
deploy-local.bat docker   # Docker deployment
deploy-local.bat compose  # Docker Compose deployment
```

#### For Windows (PowerShell):
```powershell
# Start development server
.\deploy-local.ps1

# Or specify mode
.\deploy-local.ps1 -Mode dev      # Development server
.\deploy-local.ps1 -Mode prod     # Production server
.\deploy-local.ps1 -Mode docker   # Docker deployment
.\deploy-local.ps1 -Mode compose  # Docker Compose deployment
```

### Option 2: Using npm Scripts

```bash
# Development server
npm run dev

# Production build and start
npm run deploy:build

# Docker deployment
npm run deploy:docker

# Clean and reinstall
npm run clean
```

### Option 3: Manual Commands

#### Development Mode:
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

#### Production Mode:
```bash
# Install dependencies
npm install

# Build the application
npm run build

# Start production server
npm start
```

#### Docker Mode:
```bash
# Build Docker image
docker build -t starwars-game .

# Run container
docker run -d -p 5000:5000 --name starwars-game-container starwars-game
```

#### Docker Compose Mode:
```bash
# Start all services
docker-compose up -d

# Stop services
docker-compose down
```

## 🌐 Accessing the Game

Once deployed, your game will be available at:
- **Local URL**: http://localhost:5000
- **Network URL**: http://[your-ip]:5000

## 🎮 Game Features

Your local deployment includes all enhanced features:

- ✅ **Main Menu** with settings and high scores
- ✅ **Pause/Resume** functionality (ESC key)
- ✅ **Difficulty Levels** (Easy/Normal/Hard)
- ✅ **Audio Settings** (Master/Music/SFX volume)
- ✅ **Graphics Settings** (Quality levels)
- ✅ **FPS Counter** and debug information
- ✅ **Error Handling** with recovery
- ✅ **Performance Monitoring**

## 🔧 Development Commands

### Available npm Scripts:
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run check        # TypeScript type checking
npm run deploy:local # Run local deployment script
npm run deploy:docker # Docker deployment
npm run deploy:build # Build and start production
npm run clean        # Clean and reinstall dependencies
```

### Available Deployment Script Options:
- `dev` - Start development server (default)
- `prod` - Start production server
- `build` - Build the application only
- `docker` - Deploy using Docker
- `compose` - Deploy using Docker Compose
- `clean` - Clean up node_modules and dist
- `help` - Show help message

## 🐳 Docker Commands

### Basic Docker Commands:
```bash
# Build image
docker build -t starwars-game .

# Run container
docker run -d -p 5000:5000 --name starwars-game-container starwars-game

# Stop container
docker stop starwars-game-container

# Remove container
docker rm starwars-game-container

# View logs
docker logs starwars-game-container

# Remove image
docker rmi starwars-game
```

### Docker Compose Commands:
```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f

# Restart services
docker-compose restart

# Rebuild and start
docker-compose up -d --build
```

## 🛠️ Troubleshooting

### Common Issues:

#### 1. **Port 5000 Already in Use**
```bash
# Find process using port 5000
lsof -i :5000  # macOS/Linux
netstat -ano | findstr :5000  # Windows

# Kill process
kill -9 [PID]  # macOS/Linux
taskkill /PID [PID] /F  # Windows
```

#### 2. **Node.js Version Issues**
```bash
# Check Node.js version
node --version

# Update Node.js to 18+
# Visit: https://nodejs.org/
```

#### 3. **Docker Issues**
```bash
# Check Docker status
docker --version
docker-compose --version

# Restart Docker service
sudo systemctl restart docker  # Linux
# Or restart Docker Desktop on Windows/macOS
```

#### 4. **Permission Issues (Linux/macOS)**
```bash
# Make scripts executable
chmod +x deploy-local.sh
chmod +x deploy-azure.sh
```

#### 5. **PowerShell Execution Policy (Windows)**
```powershell
# Allow script execution
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

## 📊 Performance Tips

### For Development:
- Use `npm run dev` for hot reloading
- Enable FPS counter in game settings
- Use debug mode for performance monitoring

### For Production:
- Use `npm run build` to optimize the build
- Enable production optimizations
- Monitor memory usage and FPS

### For Docker:
- Use multi-stage builds for smaller images
- Enable Docker layer caching
- Use `.dockerignore` to exclude unnecessary files

## 🔍 Monitoring and Debugging

### Development Tools:
- **Browser DevTools**: F12 for debugging
- **FPS Counter**: Enable in game settings
- **Debug Mode**: Enable in game settings
- **Console Logs**: Check browser console

### Performance Monitoring:
- **Memory Usage**: Monitor in browser DevTools
- **Frame Rate**: Use in-game FPS counter
- **Network**: Check browser Network tab
- **Errors**: Check browser Console tab

## 📝 Environment Variables

### Development:
```bash
NODE_ENV=development
PORT=5000
```

### Production:
```bash
NODE_ENV=production
PORT=5000
```

## 🚀 Next Steps

After successful local deployment:

1. **Test all game features**
2. **Check performance on different devices**
3. **Deploy to Azure** using `./deploy-azure.sh`
4. **Set up CI/CD** with Azure DevOps
5. **Share with others** via GitHub repository

## 📞 Support

If you encounter issues:

1. Check the troubleshooting section above
2. Review the console logs
3. Check the GitHub repository issues
4. Contact support: support@example.com

---

**Happy Gaming! 🎮**
