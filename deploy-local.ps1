# Local Deployment Script for Star Wars Game (PowerShell)
# This script sets up and runs the game locally for development and testing

param(
    [string]$Mode = "dev"
)

# Colors for output
$Red = "Red"
$Green = "Green"
$Yellow = "Yellow"
$Blue = "Blue"

function Write-Status {
    param([string]$Message)
    Write-Host "[INFO] $Message" -ForegroundColor $Blue
}

function Write-Success {
    param([string]$Message)
    Write-Host "[SUCCESS] $Message" -ForegroundColor $Green
}

function Write-Warning {
    param([string]$Message)
    Write-Host "[WARNING] $Message" -ForegroundColor $Yellow
}

function Write-Error {
    param([string]$Message)
    Write-Host "[ERROR] $Message" -ForegroundColor $Red
}

function Test-NodeJS {
    try {
        $nodeVersion = node --version
        Write-Success "Node.js $nodeVersion is installed"
        return $true
    }
    catch {
        Write-Error "Node.js is not installed. Please install Node.js 18+ first."
        Write-Host "Visit: https://nodejs.org/"
        return $false
    }
}

function Test-NPM {
    try {
        $npmVersion = npm --version
        Write-Success "npm $npmVersion is installed"
        return $true
    }
    catch {
        Write-Error "npm is not installed. Please install npm first."
        return $false
    }
}

function Install-Dependencies {
    Write-Status "Installing dependencies..."
    if (-not (Test-Path "node_modules")) {
        npm install
        if ($LASTEXITCODE -ne 0) {
            Write-Error "Failed to install dependencies"
            exit 1
        }
        Write-Success "Dependencies installed successfully"
    }
    else {
        Write-Status "Dependencies already installed, updating..."
        npm update
        Write-Success "Dependencies updated"
    }
}

function Build-App {
    Write-Status "Building the application..."
    npm run build
    if ($LASTEXITCODE -ne 0) {
        Write-Error "Failed to build application"
        exit 1
    }
    Write-Success "Application built successfully"
}

function Start-Dev {
    Write-Status "Starting development server..."
    Write-Success "Game will be available at: http://localhost:5000"
    Write-Status "Press Ctrl+C to stop the server"
    Write-Host ""
    npm run dev
}

function Start-Prod {
    Write-Status "Starting production server..."
    Write-Success "Game will be available at: http://localhost:5000"
    Write-Status "Press Ctrl+C to stop the server"
    Write-Host ""
    npm start
}

function Start-Docker {
    try {
        docker --version | Out-Null
    }
    catch {
        Write-Error "Docker is not installed. Please install Docker first."
        Write-Host "Visit: https://docs.docker.com/get-docker/"
        exit 1
    }

    Write-Status "Building Docker image..."
    docker build -t starwars-game .
    if ($LASTEXITCODE -ne 0) {
        Write-Error "Failed to build Docker image"
        exit 1
    }
    Write-Success "Docker image built successfully"

    Write-Status "Starting Docker container..."
    docker run -d -p 5000:5000 --name starwars-game-container starwars-game
    if ($LASTEXITCODE -ne 0) {
        Write-Error "Failed to start Docker container"
        exit 1
    }
    Write-Success "Docker container started"
    Write-Success "Game is available at: http://localhost:5000"

    Write-Host ""
    Write-Status "Docker commands:"
    Write-Host "  Stop container: docker stop starwars-game-container"
    Write-Host "  Remove container: docker rm starwars-game-container"
    Write-Host "  View logs: docker logs starwars-game-container"
}

function Start-DockerCompose {
    try {
        docker-compose --version | Out-Null
    }
    catch {
        Write-Error "Docker Compose is not installed. Please install Docker Compose first."
        exit 1
    }

    Write-Status "Starting with Docker Compose..."
    docker-compose up -d
    if ($LASTEXITCODE -ne 0) {
        Write-Error "Failed to start services with Docker Compose"
        exit 1
    }
    Write-Success "Services started with Docker Compose"
    Write-Success "Game is available at: http://localhost:5000"

    Write-Host ""
    Write-Status "Docker Compose commands:"
    Write-Host "  Stop services: docker-compose down"
    Write-Host "  View logs: docker-compose logs -f"
    Write-Host "  Restart: docker-compose restart"
}

function Clear-Project {
    Write-Status "Cleaning up..."
    if (Test-Path "node_modules") {
        Remove-Item -Recurse -Force "node_modules"
    }
    if (Test-Path "dist") {
        Remove-Item -Recurse -Force "dist"
    }
    Write-Success "Cleanup completed"
}

function Show-Help {
    Write-Host "Star Wars Game - Local Deployment Script (PowerShell)"
    Write-Host ""
    Write-Host "Usage: .\deploy-local.ps1 [-Mode <OPTION>]"
    Write-Host ""
    Write-Host "Options:"
    Write-Host "  dev         Start development server (default)"
    Write-Host "  prod        Start production server"
    Write-Host "  build       Build the application only"
    Write-Host "  docker      Deploy using Docker"
    Write-Host "  compose     Deploy using Docker Compose"
    Write-Host "  clean       Clean up node_modules and dist"
    Write-Host "  help        Show this help message"
    Write-Host ""
    Write-Host "Examples:"
    Write-Host "  .\deploy-local.ps1                    # Start development server"
    Write-Host "  .\deploy-local.ps1 -Mode dev          # Start development server"
    Write-Host "  .\deploy-local.ps1 -Mode prod         # Start production server"
    Write-Host "  .\deploy-local.ps1 -Mode docker       # Deploy with Docker"
    Write-Host "  .\deploy-local.ps1 -Mode compose      # Deploy with Docker Compose"
}

# Main script logic
Write-Host "🚀 Starting local deployment for Star Wars Game..." -ForegroundColor $Blue

switch ($Mode.ToLower()) {
    "dev" {
        if (-not (Test-NodeJS) -or -not (Test-NPM)) { exit 1 }
        Install-Dependencies
        Start-Dev
    }
    "prod" {
        if (-not (Test-NodeJS) -or -not (Test-NPM)) { exit 1 }
        Install-Dependencies
        Build-App
        Start-Prod
    }
    "build" {
        if (-not (Test-NodeJS) -or -not (Test-NPM)) { exit 1 }
        Install-Dependencies
        Build-App
        Write-Success "Build completed. Run '.\deploy-local.ps1 -Mode prod' to start production server."
    }
    "docker" {
        Start-Docker
    }
    "compose" {
        Start-DockerCompose
    }
    "clean" {
        Clear-Project
    }
    "help" {
        Show-Help
    }
    default {
        Write-Error "Unknown option: $Mode"
        Show-Help
        exit 1
    }
}
