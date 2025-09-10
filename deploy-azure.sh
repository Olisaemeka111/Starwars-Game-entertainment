#!/bin/bash

# Azure Deployment Script for Star Wars Game
# This script automates the deployment process to Azure Web Apps

set -e

# Configuration
RESOURCE_GROUP="starwars-rg"
APP_NAME="starwars-game-app"
REGISTRY_NAME="starwarsregistry"
LOCATION="eastus"
IMAGE_NAME="starwars-game"
TAG="latest"

echo "🚀 Starting Azure deployment for Star Wars Game..."

# Check if Azure CLI is installed
if ! command -v az &> /dev/null; then
    echo "❌ Azure CLI is not installed. Please install it first."
    echo "Visit: https://docs.microsoft.com/en-us/cli/azure/install-azure-cli"
    exit 1
fi

# Check if logged in to Azure
if ! az account show &> /dev/null; then
    echo "🔐 Please log in to Azure..."
    az login
fi

echo "✅ Azure CLI is ready"

# Create resource group
echo "📦 Creating resource group..."
az group create --name $RESOURCE_GROUP --location $LOCATION --output table

# Create container registry
echo "🐳 Creating Azure Container Registry..."
az acr create --resource-group $RESOURCE_GROUP --name $REGISTRY_NAME --sku Basic --admin-enabled true --output table

# Get registry login server
REGISTRY_LOGIN_SERVER=$(az acr show --name $REGISTRY_NAME --resource-group $RESOURCE_GROUP --query loginServer --output tsv)
echo "📋 Registry login server: $REGISTRY_LOGIN_SERVER"

# Build and push Docker image
echo "🔨 Building and pushing Docker image..."
az acr build --registry $REGISTRY_NAME --image $IMAGE_NAME:$TAG . --output table

# Create App Service plan
echo "📋 Creating App Service plan..."
az appservice plan create --name "${APP_NAME}-plan" --resource-group $RESOURCE_GROUP --location $LOCATION --is-linux --sku B1 --output table

# Create Web App
echo "🌐 Creating Web App..."
az webapp create --resource-group $RESOURCE_GROUP --plan "${APP_NAME}-plan" --name $APP_NAME --deployment-container-image-name $REGISTRY_LOGIN_SERVER/$IMAGE_NAME:$TAG --output table

# Configure app settings
echo "⚙️ Configuring app settings..."
az webapp config appsettings set --resource-group $RESOURCE_GROUP --name $APP_NAME --settings \
    NODE_ENV=production \
    PORT=5000 \
    WEBSITES_PORT=5000 \
    --output table

# Enable continuous deployment
echo "🔄 Enabling continuous deployment..."
az webapp deployment container config --enable-cd --resource-group $RESOURCE_GROUP --name $APP_NAME --output table

# Get the web app URL
WEB_APP_URL=$(az webapp show --resource-group $RESOURCE_GROUP --name $APP_NAME --query defaultHostName --output tsv)
echo "🎉 Deployment completed!"
echo "🌐 Your game is available at: https://$WEB_APP_URL"
echo "📊 Monitor your app at: https://portal.azure.com"

# Optional: Open the app in browser
if command -v open &> /dev/null; then
    echo "🌐 Opening game in browser..."
    open "https://$WEB_APP_URL"
elif command -v xdg-open &> /dev/null; then
    echo "🌐 Opening game in browser..."
    xdg-open "https://$WEB_APP_URL"
fi

echo "✅ Deployment script completed successfully!"
