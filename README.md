# Horse Racing AI Predictor

An AI-powered horse racing prediction system that analyzes comprehensive performance metrics from The Racing API to identify likely winners across multiple races.

## Features

- 🎯 **AI-Powered Analysis**: Uses GPT-4 to analyze racing data across multiple dimensions (performance, human factors, context, market signals)
- 🏇 **Live Racing Data**: Connects to The Racing API for real-time race cards and comprehensive racing information
- 📊 **Multi-Dimensional Metrics**: Evaluates form, speed figures, jockey/trainer stats, going conditions, draw positions, odds movements, and more
- 🏆 **Top 5 Picks**: Automatically identifies the highest-confidence predictions across all races
- 📍 **Racecourse Grouping**: Organizes predictions by venue for easy navigation
- 💾 **Persistent History**: Saves analysis sessions for later review using KV storage
- 🎨 **Professional UI**: Clean, data-focused design with Inter typography and racing-inspired color scheme
- 🔧 **API Testing Panel**: Built-in diagnostics to test API connectivity and troubleshoot issues

## 🚀 Quick Start

### ⚡ Two Simple Steps to Get Running

#### Step 1: Start the Proxy Server

Open a **NEW terminal window** and run:

```bash
node proxy-server.js
```

You should see:
```
🚀 Racing API Proxy Server
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📡 Server running on http://localhost:3001
```

**⚠️ IMPORTANT: Keep this terminal window open!**

Alternative startup scripts:
- **Mac/Linux**: `./start-proxy.sh` (may need `chmod +x start-proxy.sh` first)
- **Windows**: `start-proxy.bat`

#### Step 2: That's It! 🎉

The app is already configured to use the proxy. A `.env` file has been created with:

```env
VITE_USE_PROXY=true
VITE_PROXY_URL=http://localhost:3001/api
```

If you need to restart the Spark app to pick up the config:
```bash
npm run dev
```

#### Step 3: Test the Connection ✅

1. Open the app in your browser
2. Go to the **API Test** tab
3. Click **"Run API Connection Tests"**
4. All tests should pass! ✓

If tests fail, see [START_HERE.md](START_HERE.md) or [PROXY_SETUP.md](PROXY_SETUP.md) for troubleshooting.

---

### 💡 Why Do I Need This?

The Racing API blocks direct browser requests (CORS policy). The proxy server:
- Runs on your computer
- Acts as a secure bridge between the browser and the API
- Stores credentials safely (never exposed to browser)
- Is standard practice for professional APIs

---

## How It Works

1. **Fetch Races**: Click "New Races" to fetch today's live race cards from The Racing API
2. **Auto-Analyze**: Click "Analyze All Races" to run AI analysis on each race using comprehensive metrics
3. **Review Predictions**: View AI predictions grouped by racecourse with confidence scores and detailed reasoning
4. **Check Top Picks**: Navigate to the "Top 5 Picks" tab to see the best bets across all races
5. **Track History**: Review past analysis sessions in the History tab

## Understanding CORS & The Proxy Server

### What is CORS?

CORS (Cross-Origin Resource Sharing) is a browser security feature that prevents web pages from making requests to different domains. The Racing API doesn't allow direct browser access for security reasons.

### Why Do I Need a Proxy?

```
❌ Without Proxy:
Browser → The Racing API (BLOCKED by CORS)

✅ With Proxy:
Browser → Proxy Server → The Racing API → Proxy Server → Browser
         (No CORS restrictions on server-to-server calls)
```

The proxy server:
- Runs on your local machine (or a server you control)
- Accepts requests from your browser
- Forwards them to The Racing API with proper authentication
- Returns the response to your browser with CORS headers that allow access

### Is This Secure?

Yes! For local development, this is completely secure:
- The proxy runs on `localhost` (your computer)
- API credentials are stored on the server, not exposed to the browser
- Only you can access the proxy

For production deployment, you'd deploy the proxy to a server you control (Heroku, Railway, Vercel, etc.).

## Documentation

- **[PROXY_SETUP.md](PROXY_SETUP.md)** - Comprehensive proxy server setup guide with troubleshooting
- **[BACKEND_PROXY_GUIDE.md](BACKEND_PROXY_GUIDE.md)** - Technical details about the proxy implementation
- **[PRD.md](PRD.md)** - Product requirements and design specifications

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
