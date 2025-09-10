# Star Wars Space Combat Game

A robust 3D space combat game built with React Three Fiber, featuring advanced game mechanics, comprehensive settings, and Azure deployment support.

## 🚀 Features

### Game Mechanics
- **3D Space Combat**: Immersive 3D gameplay with WebGL rendering
- **Multiple Enemy Types**: Scout, Fighter, and Bomber ships with unique AI behaviors
- **Wave-based Progression**: Increasingly challenging waves with scaling difficulty
- **Health System**: Player shields with visual feedback
- **Scoring System**: High score tracking with local storage persistence

### User Experience
- **Main Menu**: Complete menu system with settings and high scores
- **Pause/Resume**: Full pause functionality with ESC key
- **Settings Panel**: Comprehensive audio, graphics, and gameplay settings
- **Difficulty Levels**: Easy, Normal, and Hard modes with balanced scaling
- **FPS Counter**: Optional performance monitoring
- **Debug Mode**: Development tools and performance metrics

### Technical Features
- **Error Handling**: Comprehensive error boundaries and recovery
- **Performance Optimization**: Frame rate limiting and memory management
- **Responsive Design**: Works on desktop and mobile devices
- **WebGL Fallback**: Graceful degradation for unsupported browsers
- **Resource Management**: Automatic cleanup and memory leak prevention

## 🛠️ Technology Stack

### Frontend
- **React 18** with TypeScript
- **React Three Fiber** for 3D graphics
- **Zustand** for state management
- **Tailwind CSS** for styling
- **Vite** for build tooling

### Backend
- **Express.js** server
- **PostgreSQL** with Drizzle ORM
- **Health check endpoints**

### Deployment
- **Docker** containerization
- **Azure Web Apps** deployment
- **Azure DevOps** CI/CD pipeline

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Docker (for containerized deployment)
- Azure CLI (for Azure deployment)

### Local Development

1. **Clone and install dependencies:**
   ```bash
   git clone <repository-url>
   cd StarWarsArcade
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open browser:**
   Navigate to `http://localhost:5000`

### Docker Deployment

1. **Build the Docker image:**
   ```bash
   docker build -t starwars-game .
   ```

2. **Run with Docker Compose:**
   ```bash
   docker-compose up -d
   ```

3. **Access the game:**
   Navigate to `http://localhost:5000`

## ☁️ Azure Deployment

### Prerequisites
- Azure subscription
- Azure Container Registry
- Azure Web App for Containers

### Method 1: Azure CLI

1. **Login to Azure:**
   ```bash
   az login
   ```

2. **Create resource group:**
   ```bash
   az group create --name starwars-rg --location eastus
   ```

3. **Create container registry:**
   ```bash
   az acr create --resource-group starwars-rg --name starwarsregistry --sku Basic
   ```

4. **Build and push image:**
   ```bash
   az acr build --registry starwarsregistry --image starwars-game .
   ```

5. **Create web app:**
   ```bash
   az webapp create --resource-group starwars-rg --plan starwars-plan --name starwars-game-app --deployment-container-image-name starwarsregistry.azurecr.io/starwars-game:latest
   ```

### Method 2: Azure DevOps Pipeline

1. **Set up Azure DevOps project**
2. **Import the repository**
3. **Configure the pipeline using `azure-pipelines.yml`**
4. **Set up service connections for Azure Container Registry and Web App**

### Method 3: Azure Portal

1. **Create a new Web App for Containers**
2. **Configure container settings:**
   - Image source: Azure Container Registry
   - Image: `starwars-game:latest`
   - Tag: `latest`
3. **Configure app settings:**
   ```json
   {
     "NODE_ENV": "production",
     "PORT": "5000"
   }
   ```

## 🎮 Game Controls

- **WASD / Arrow Keys**: Move ship
- **SPACE**: Shoot lasers
- **SHIFT**: Boost speed
- **ESC**: Pause/Resume game

## ⚙️ Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | `development` |
| `PORT` | Server port | `5000` |
| `DATABASE_URL` | PostgreSQL connection string | - |

### Game Settings

The game includes comprehensive settings accessible through the main menu:

- **Audio**: Master, Music, and SFX volume controls
- **Graphics**: Quality settings (Low/Medium/High)
- **Gameplay**: Difficulty levels and auto-pause options
- **Performance**: FPS counter and debug information

## 🔧 Development

### Project Structure
```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── game/      # Game-specific components
│   │   │   └── ui/        # UI components
│   │   ├── lib/           # Utilities and stores
│   │   └── App.tsx        # Main application
│   └── public/            # Static assets
├── server/                # Express.js backend
├── shared/                # Shared types and schemas
├── .azure/               # Azure deployment configs
├── Dockerfile            # Docker configuration
└── docker-compose.yml    # Docker Compose setup
```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run check` - TypeScript type checking

### Performance Monitoring

The game includes built-in performance monitoring:

- **FPS Counter**: Real-time frame rate display
- **Memory Tracking**: Memory usage monitoring
- **Resource Management**: Automatic cleanup
- **Error Reporting**: Comprehensive error handling

## 🐛 Troubleshooting

### Common Issues

1. **WebGL Not Supported**
   - Ensure hardware acceleration is enabled
   - Update graphics drivers
   - Try a different browser

2. **Performance Issues**
   - Lower graphics quality in settings
   - Close other browser tabs
   - Check system requirements

3. **Audio Issues**
   - Check browser audio permissions
   - Ensure audio is not muted
   - Try refreshing the page

### Debug Mode

Enable debug mode in settings to see:
- Game state information
- Performance metrics
- Memory usage
- Error details

## 📊 Performance Requirements

### Minimum Requirements
- **CPU**: 2.0 GHz dual-core
- **RAM**: 4 GB
- **GPU**: WebGL 1.0 compatible
- **Browser**: Chrome 80+, Firefox 75+, Safari 13+

### Recommended Requirements
- **CPU**: 3.0 GHz quad-core
- **RAM**: 8 GB
- **GPU**: WebGL 2.0 compatible with hardware acceleration
- **Browser**: Latest Chrome, Firefox, or Safari

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and bug reports:
- Create an issue in the GitHub repository
- Contact: support@example.com
- Documentation: [Wiki](https://github.com/your-repo/wiki)

## 🎯 Roadmap

- [ ] Multiplayer support
- [ ] Additional enemy types
- [ ] Power-ups and upgrades
- [ ] Leaderboards
- [ ] Mobile touch controls
- [ ] VR support
- [ ] Sound effects library expansion
- [ ] Particle effects enhancement
# Starwars-Game-entertainment
