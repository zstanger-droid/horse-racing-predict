# Horse Racing AI Predictor

An AI-powered horse racing prediction system that analyzes comprehensive performance metrics to identify likely winners across multiple races.

## Features

- 🎯 **AI-Powered Analysis**: Uses GPT-4 to analyze racing data across multiple dimensions (performance, human factors, context, market signals)
- 🌐 **Live API Integration**: Connects to The Racing API for real-time race data (requires proxy server)
- 📊 **Multi-Dimensional Metrics**: Evaluates form, speed figures, jockey/trainer stats, going conditions, draw positions, odds movements, and more
- 🏆 **Top 5 Picks**: Automatically identifies the highest-confidence predictions across all races
- 📍 **Racecourse Grouping**: Organizes predictions by venue for easy navigation
- 💾 **Persistent History**: Saves analysis sessions for later review using KV storage
- 🎨 **Professional UI**: Clean, data-focused design with Inter typography and racing-inspired color scheme
- 🧪 **API Testing**: Built-in test panel to verify Racing API connectivity

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Start the Development Server

```bash
npm run dev
```

### 3. (Optional) Enable Live API Data

By default, the app will attempt to connect directly to The Racing API, which will fail due to CORS restrictions. To enable live data:

**Option A: Quick Start (Recommended)**

```bash
# In a new terminal, start the proxy server
node proxy-server.js

# Create .env file with proxy configuration
echo "VITE_USE_PROXY=true" > .env
echo "VITE_PROXY_URL=http://localhost:3001/api" >> .env

# Restart your dev server
npm run dev
```

See `PROXY_QUICKSTART.md` for detailed setup instructions.

**Option B: Full Production Setup**

See `BACKEND_PROXY_GUIDE.md` for comprehensive documentation on deploying a production-ready proxy server to various platforms (Heroku, Vercel, Cloudflare Workers, etc.).

## How It Works

1. **Fetch Live Races**: Click "New Races" to fetch today's races from The Racing API (requires proxy server)
2. **Analyze**: Click "Analyze All Races" to run AI analysis on each race
3. **Review Predictions**: View AI predictions grouped by racecourse with confidence scores and detailed reasoning
4. **Check Top Picks**: Navigate to the "Top 5 Picks" tab to see the best bets across all races
5. **Track History**: Review past analysis sessions in the History tab
6. **Test API**: Use the "API Test" tab to verify your connection to The Racing API

## About Racing Data & CORS

### The Challenge

The Racing API blocks direct browser requests due to CORS (Cross-Origin Resource Sharing) security policies. This is intentional and standard for production APIs to prevent credential exposure and abuse.

### The Solution: Backend Proxy Server

This project includes multiple proxy server implementations that solve the CORS problem:

1. **Simple Node.js Proxy** (`proxy-server.js`)
   - No dependencies required (uses built-in Node.js modules)
   - Perfect for local development
   - Start with: `node proxy-server.js`
   - See `PROXY_QUICKSTART.md` for setup

2. **Production-Ready Options** (`BACKEND_PROXY_GUIDE.md`)
   - Express.js server (full-featured)
   - Cloudflare Workers (serverless)
   - Vercel Functions (serverless)
   - Heroku, Railway, AWS Lambda, and more
   - Includes security best practices, rate limiting, logging

### How the Proxy Works

```
Browser App → Proxy Server → Racing API
            ← Proxy Server ← Racing API
```

The proxy server:
- ✅ Runs on your machine/server (no CORS restrictions)
- ✅ Securely stores API credentials
- ✅ Forwards requests between your browser and The Racing API
- ✅ Adds proper CORS headers for browser access

### Quick Setup

```bash
# 1. Start the proxy (in a new terminal)
node proxy-server.js

# 2. Configure the app
echo "VITE_USE_PROXY=true" > .env
echo "VITE_PROXY_URL=http://localhost:3001/api" >> .env

# 3. Restart your dev server
npm run dev

# 4. Test in the app
# Go to "API Test" tab and click "Run API Connection Tests"
```

### Documentation

- **Quick Start**: `PROXY_QUICKSTART.md` - Get running in 5 minutes
- **Full Guide**: `BACKEND_PROXY_GUIDE.md` - Production deployment, security, all platforms
- **CORS Explanation**: `API_CORS_EXPLANATION.md` - Why this is necessary

## Technology Stack

- **React 19** + **TypeScript**: Modern UI development
- **Tailwind CSS v4**: Utility-first styling
- **shadcn/ui v4**: High-quality component library
- **Framer Motion**: Smooth animations
- **Spark KV Store**: Persistent data storage
- **GPT-4**: AI analysis engine
- **Vite**: Fast build tooling

## License

The Spark Template files and resources from GitHub are licensed under the terms of the MIT license, Copyright GitHub, Inc.
