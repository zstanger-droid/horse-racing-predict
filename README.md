# Horse Racing AI Predictor

An AI-powered horse racing prediction system that analyzes comprehensive performance metrics to identify likely winners across multiple races.

## Features

- 🎯 **AI-Powered Analysis**: Uses GPT-4 to analyze racing data across multiple dimensions (performance, human factors, context, market signals)
- 🏇 **Realistic Race Simulation**: Generates comprehensive racing data with authentic horses, jockeys, trainers, and metrics
- 📊 **Multi-Dimensional Metrics**: Evaluates form, speed figures, jockey/trainer stats, going conditions, draw positions, odds movements, and more
- 🏆 **Top 5 Picks**: Automatically identifies the highest-confidence predictions across all races
- 📍 **Racecourse Grouping**: Organizes predictions by venue for easy navigation
- 💾 **Persistent History**: Saves analysis sessions for later review using KV storage
- 🎨 **Professional UI**: Clean, data-focused design with Inter typography and racing-inspired color scheme

## How It Works

1. **Generate Races**: Click "New Races" to generate realistic racing data with comprehensive metrics
2. **Analyze**: Click "Analyze All Races" to run AI analysis on each race
3. **Review Predictions**: View AI predictions grouped by racecourse with confidence scores and detailed reasoning
4. **Check Top Picks**: Navigate to the "Top 5 Picks" tab to see the best bets across all races
5. **Track History**: Review past analysis sessions in the History tab

## About Racing Data

This application uses **realistic simulated racing data** rather than connecting to external racing APIs. Here's why:

### CORS Restrictions

Browser-based applications cannot directly connect to external racing APIs due to CORS (Cross-Origin Resource Sharing) security restrictions. Racing APIs typically don't allow direct browser requests for security reasons.

### Solutions for Live Data

If you need to connect to real racing APIs in the future, you have several options:

1. **Backend Proxy** (Recommended for production):
   - Create a backend service (Node.js, Python, etc.) that fetches data from racing APIs
   - Your frontend calls your backend, which then calls the racing API
   - Your backend adds appropriate CORS headers to allow browser access
   - This keeps API credentials secure on the server

2. **CORS Proxy Services** (Development/testing only):
   - Third-party services like `cors-anywhere` or `allorigins`
   - ⚠️ Not recommended for production (security, reliability, rate limiting concerns)

3. **Browser Extensions** (Local development only):
   - CORS-disabling browser extensions
   - ⚠️ Only for local testing, not a real solution

### Current Approach: Realistic Simulation

The current implementation generates realistic racing data that includes:
- Authentic UK racecourses (Ascot, Cheltenham, Newmarket, York, Epsom)
- Real horse, jockey, and trainer names
- Comprehensive metrics (form, speed figures, weight, going conditions, odds)
- Varied race classes and distances
- Realistic statistical distributions

This provides excellent training data for the AI prediction system and demonstrates the full functionality of the application.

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
