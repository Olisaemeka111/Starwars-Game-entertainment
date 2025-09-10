@echo off
REM Local Deployment Script for Star Wars Game (Windows)
REM This script sets up and runs the game locally for development and testing

setlocal enabledelayedexpansion

echo 🚀 Starting local deployment for Star Wars Game...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed. Please install Node.js 18+ first.
    echo Visit: https://nodejs.org/
    pause
    exit /b 1
)

echo [SUCCESS] Node.js is installed
node --version

REM Check if npm is installed
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] npm is not installed. Please install npm first.
    pause
    exit /b 1
)

echo [SUCCESS] npm is installed
npm --version

REM Parse command line arguments
set "mode=%~1"
if "%mode%"=="" set "mode=dev"

if "%mode%"=="dev" goto :dev
if "%mode%"=="prod" goto :prod
if "%mode%"=="build" goto :build
if "%mode%"=="docker" goto :docker
if "%mode%"=="compose" goto :compose
if "%mode%"=="clean" goto :clean
if "%mode%"=="help" goto :help
if "%mode%"=="-h" goto :help
if "%mode%"=="--help" goto :help

echo [ERROR] Unknown option: %mode%
goto :help

:dev
echo [INFO] Starting development server...
if not exist "node_modules" (
    echo [INFO] Installing dependencies...
    npm install
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to install dependencies
        pause
        exit /b 1
    )
    echo [SUCCESS] Dependencies installed successfully
) else (
    echo [INFO] Dependencies already installed
)

echo [SUCCESS] Game will be available at: http://localhost:5000
echo [INFO] Press Ctrl+C to stop the server
echo.
npm run dev
goto :end

:prod
echo [INFO] Starting production server...
if not exist "node_modules" (
    echo [INFO] Installing dependencies...
    npm install
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to install dependencies
        pause
        exit /b 1
    )
    echo [SUCCESS] Dependencies installed successfully
)

echo [INFO] Building the application...
npm run build
if %errorlevel% neq 0 (
    echo [ERROR] Failed to build application
    pause
    exit /b 1
)
echo [SUCCESS] Application built successfully

echo [SUCCESS] Game will be available at: http://localhost:5000
echo [INFO] Press Ctrl+C to stop the server
echo.
npm start
goto :end

:build
echo [INFO] Building the application...
if not exist "node_modules" (
    echo [INFO] Installing dependencies...
    npm install
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to install dependencies
        pause
        exit /b 1
    )
    echo [SUCCESS] Dependencies installed successfully
)

npm run build
if %errorlevel% neq 0 (
    echo [ERROR] Failed to build application
    pause
    exit /b 1
)
echo [SUCCESS] Build completed. Run 'deploy-local.bat prod' to start production server.
goto :end

:docker
echo [INFO] Checking Docker installation...
docker --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Docker is not installed. Please install Docker first.
    echo Visit: https://docs.docker.com/get-docker/
    pause
    exit /b 1
)

echo [INFO] Building Docker image...
docker build -t starwars-game .
if %errorlevel% neq 0 (
    echo [ERROR] Failed to build Docker image
    pause
    exit /b 1
)
echo [SUCCESS] Docker image built successfully

echo [INFO] Starting Docker container...
docker run -d -p 5000:5000 --name starwars-game-container starwars-game
if %errorlevel% neq 0 (
    echo [ERROR] Failed to start Docker container
    pause
    exit /b 1
)
echo [SUCCESS] Docker container started
echo [SUCCESS] Game is available at: http://localhost:5000

echo.
echo [INFO] Docker commands:
echo   Stop container: docker stop starwars-game-container
echo   Remove container: docker rm starwars-game-container
echo   View logs: docker logs starwars-game-container
goto :end

:compose
echo [INFO] Checking Docker Compose installation...
docker-compose --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Docker Compose is not installed. Please install Docker Compose first.
    pause
    exit /b 1
)

echo [INFO] Starting with Docker Compose...
docker-compose up -d
if %errorlevel% neq 0 (
    echo [ERROR] Failed to start services with Docker Compose
    pause
    exit /b 1
)
echo [SUCCESS] Services started with Docker Compose
echo [SUCCESS] Game is available at: http://localhost:5000

echo.
echo [INFO] Docker Compose commands:
echo   Stop services: docker-compose down
echo   View logs: docker-compose logs -f
echo   Restart: docker-compose restart
goto :end

:clean
echo [INFO] Cleaning up...
if exist "node_modules" rmdir /s /q "node_modules"
if exist "dist" rmdir /s /q "dist"
echo [SUCCESS] Cleanup completed
goto :end

:help
echo Star Wars Game - Local Deployment Script (Windows)
echo.
echo Usage: deploy-local.bat [OPTION]
echo.
echo Options:
echo   dev         Start development server (default)
echo   prod        Start production server
echo   build       Build the application only
echo   docker      Deploy using Docker
echo   compose     Deploy using Docker Compose
echo   clean       Clean up node_modules and dist
echo   help        Show this help message
echo.
echo Examples:
echo   deploy-local.bat          # Start development server
echo   deploy-local.bat dev      # Start development server
echo   deploy-local.bat prod     # Start production server
echo   deploy-local.bat docker   # Deploy with Docker
echo   deploy-local.bat compose  # Deploy with Docker Compose
goto :end

:end
pause
