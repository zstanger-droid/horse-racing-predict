#!/bin/bash

# Proxy Server Starter Script
# This script helps you start the proxy server with proper configuration

echo "🚀 Starting Racing API Proxy Server"
echo ""

# Check if proxy-server.js exists
if [ ! -f "proxy-server.js" ]; then
    echo "❌ Error: proxy-server.js not found in current directory"
    echo "   Make sure you're in the project root directory"
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Error: Node.js is not installed"
    echo "   Install Node.js from https://nodejs.org"
    exit 1
fi

# Check if .env file exists, if not create it
if [ ! -f ".env" ]; then
    echo "📝 Creating .env file with proxy configuration..."
    cat > .env << EOF
# Proxy Configuration
VITE_USE_PROXY=true
VITE_PROXY_URL=http://localhost:3001/api

# Note: After creating this file, restart your Spark app!
EOF
    echo "✅ Created .env file"
    echo ""
    echo "⚠️  IMPORTANT: You must restart your Spark app for changes to take effect!"
    echo ""
fi

# Get port from environment or use default
PORT=${PORT:-3001}

echo "📋 Configuration:"
echo "   Port: $PORT"
echo "   API: https://api.theracingapi.com/v1"
echo ""
echo "📌 Keep this terminal open while using the app"
echo "   Press Ctrl+C to stop the server"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Start the proxy server
PORT=$PORT node proxy-server.js
