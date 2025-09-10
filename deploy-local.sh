#!/bin/bash

# Local Deployment Script for Star Wars Game
# This script sets up and runs the game locally for development and testing

set -e

echo "🚀 Starting local deployment for Star Wars Game..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Node.js is installed
check_node() {
    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed. Please install Node.js 18+ first."
        echo "Visit: https://nodejs.org/"
        exit 1
    fi
    
    NODE_VERSION=$(node --version | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$NODE_VERSION" -lt 18 ]; then
        print_warning "Node.js version is $NODE_VERSION. Recommended version is 18+"
    else
        print_success "Node.js $(node --version) is installed"
    fi
}

# Check if npm is installed
check_npm() {
    if ! command -v npm &> /dev/null; then
        print_error "npm is not installed. Please install npm first."
        exit 1
    fi
    print_success "npm $(npm --version) is installed"
}

# Install dependencies
install_dependencies() {
    print_status "Installing dependencies..."
    if [ ! -d "node_modules" ]; then
        npm install
        print_success "Dependencies installed successfully"
    else
        print_status "Dependencies already installed, updating..."
        npm update
        print_success "Dependencies updated"
    fi
}

# Build the application
build_app() {
    print_status "Building the application..."
    npm run build
    print_success "Application built successfully"
}

# Start the development server
start_dev() {
    print_status "Starting development server..."
    print_success "Game will be available at: http://localhost:5000"
    print_status "Press Ctrl+C to stop the server"
    echo ""
    npm run dev
}

# Start production server
start_prod() {
    print_status "Starting production server..."
    print_success "Game will be available at: http://localhost:5000"
    print_status "Press Ctrl+C to stop the server"
    echo ""
    npm start
}

# Docker deployment
docker_deploy() {
    if ! command -v docker &> /dev/null; then
        print_error "Docker is not installed. Please install Docker first."
        echo "Visit: https://docs.docker.com/get-docker/"
        exit 1
    fi
    
    print_status "Building Docker image..."
    docker build -t starwars-game .
    print_success "Docker image built successfully"
    
    print_status "Starting Docker container..."
    docker run -d -p 5000:5000 --name starwars-game-container starwars-game
    print_success "Docker container started"
    print_success "Game is available at: http://localhost:5000"
    
    echo ""
    print_status "Docker commands:"
    echo "  Stop container: docker stop starwars-game-container"
    echo "  Remove container: docker rm starwars-game-container"
    echo "  View logs: docker logs starwars-game-container"
}

# Docker Compose deployment
docker_compose_deploy() {
    if ! command -v docker-compose &> /dev/null; then
        print_error "Docker Compose is not installed. Please install Docker Compose first."
        exit 1
    fi
    
    print_status "Starting with Docker Compose..."
    docker-compose up -d
    print_success "Services started with Docker Compose"
    print_success "Game is available at: http://localhost:5000"
    
    echo ""
    print_status "Docker Compose commands:"
    echo "  Stop services: docker-compose down"
    echo "  View logs: docker-compose logs -f"
    echo "  Restart: docker-compose restart"
}

# Clean up
cleanup() {
    print_status "Cleaning up..."
    rm -rf node_modules
    rm -rf dist
    print_success "Cleanup completed"
}

# Show help
show_help() {
    echo "Star Wars Game - Local Deployment Script"
    echo ""
    echo "Usage: $0 [OPTION]"
    echo ""
    echo "Options:"
    echo "  dev         Start development server (default)"
    echo "  prod        Start production server"
    echo "  build       Build the application only"
    echo "  docker      Deploy using Docker"
    echo "  compose     Deploy using Docker Compose"
    echo "  clean       Clean up node_modules and dist"
    echo "  help        Show this help message"
    echo ""
    echo "Examples:"
    echo "  $0          # Start development server"
    echo "  $0 dev      # Start development server"
    echo "  $0 prod     # Start production server"
    echo "  $0 docker   # Deploy with Docker"
    echo "  $0 compose  # Deploy with Docker Compose"
}

# Main script logic
main() {
    case "${1:-dev}" in
        "dev")
            check_node
            check_npm
            install_dependencies
            start_dev
            ;;
        "prod")
            check_node
            check_npm
            install_dependencies
            build_app
            start_prod
            ;;
        "build")
            check_node
            check_npm
            install_dependencies
            build_app
            print_success "Build completed. Run '$0 prod' to start production server."
            ;;
        "docker")
            docker_deploy
            ;;
        "compose")
            docker_compose_deploy
            ;;
        "clean")
            cleanup
            ;;
        "help"|"-h"|"--help")
            show_help
            ;;
        *)
            print_error "Unknown option: $1"
            show_help
            exit 1
            ;;
    esac
}

# Run main function with all arguments
main "$@"
