# Getting Started with Live Racing Data

This guide will help you connect your Horse Racing AI Predictor to The Racing API to get real race data.

## ⚡ Quick Start (2 Minutes)

### Two Terminals, Two Commands

You need to run **two things at the same time**:

**Terminal 1 - Start the Proxy Server:**
```bash
node proxy-server.js
```

**Terminal 2 - Start the Spark App:**
```bash
npm run dev
```

That's it! The app will automatically create the `.env` configuration file.

## 🔍 Understanding the Setup

### What's Happening?

```
┌─────────────┐         ┌──────────────┐         ┌──────────────┐
│   Browser   │ ──────> │ Proxy Server │ ──────> │ Racing API   │
│  (Port 5173)│ <────── │ (Port 3001)  │ <────── │ (External)   │
└─────────────┘         └──────────────┘         └──────────────┘
    Your App              Your Computer           The Racing API
                       (Bypasses CORS)
```

### Why Two Servers?

1. **Spark App (Port 5173)** - Your React application that runs in the browser
2. **Proxy Server (Port 3001)** - A Node.js server that talks to The Racing API

The browser can't directly access The Racing API due to CORS security policy. The proxy server acts as a middleman.

## 📝 Step-by-Step Guide

### Step 1: Start the Proxy Server

Open a terminal in your project directory and run:

**Quick method (recommended):**
```bash
# Mac/Linux
./start-proxy.sh

# Windows
start-proxy.bat
```

**Manual method:**
```bash
node proxy-server.js
```

You should see:
```
🚀 Racing API Proxy Server
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📡 Server running on http://localhost:3001
🔗 Proxying requests to https://api.theracingapi.com/v1
✅ CORS enabled for: *
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**⚠️ Important:** Keep this terminal open! The proxy must stay running.

### Step 2: Configure the App (Automatic)

The proxy script automatically creates a `.env` file with:

```env
VITE_USE_PROXY=true
VITE_PROXY_URL=http://localhost:3001/api
```

If you need to create it manually, just copy the above into a new `.env` file in the project root.

### Step 3: Start the Spark App

Open a **second terminal** and run:

```bash
npm run dev
```

### Step 4: Test the Connection

1. Open your browser to `http://localhost:5173`
2. Click on the **"API Test"** tab
3. Click **"Run API Connection Tests"**
4. All tests should pass with ✅ green checkmarks

## ✅ Verification Checklist

- [ ] Proxy server is running (`node proxy-server.js`)
- [ ] You see "Server running on http://localhost:3001"
- [ ] `.env` file exists with `VITE_USE_PROXY=true`
- [ ] Spark app is running (`npm run dev`)
- [ ] Browser is open to `http://localhost:5173`
- [ ] API Test tab shows successful connections

## 🐛 Troubleshooting

### Problem: "Cannot connect to proxy server"

**Check:** Is the proxy server running?

```bash
# Test if proxy is running
curl http://localhost:3001/health
```

**Should return:**
```json
{"status":"ok","message":"Racing API Proxy Server is running"}
```

**Fix:** Start the proxy server in a separate terminal.

### Problem: "Port 3001 already in use"

**Fix:** Either stop the other process using port 3001, or use a different port:

```bash
PORT=3002 node proxy-server.js
```

Then update `.env`:
```env
VITE_PROXY_URL=http://localhost:3002/api
```

### Problem: API returns 401 Unauthorized

**Check:** Are credentials correct in `proxy-server.js`?

Lines 25-26 should have valid credentials:
```javascript
const API_USERNAME = 'UBIeJUiwIvVmo7BQLIP2nlem';
const API_PASSWORD = 'UHBxm5l0SwmMcde9Asi6LCmA';
```

### Problem: Changes not taking effect

**Fix:** Restart both servers:

1. Press `Ctrl+C` in both terminals
2. Start proxy: `node proxy-server.js`
3. Start app: `npm run dev`

### Problem: CORS errors still showing

**Check:** Did you restart the app after creating `.env`?

Environment variables are only loaded at startup. You must restart with `npm run dev`.

## 🚀 Using the App

Once connected:

1. **Fetch Races**: Click "New Races" to load today's live race cards
2. **Analyze**: Click "Analyze All Races" to get AI predictions
3. **Top Picks**: View the 5 best betting opportunities
4. **History**: Review past analysis sessions

## 🔒 Security Notes

### Is this safe?

Yes! For local development:
- ✅ Proxy runs on `localhost` (only accessible from your computer)
- ✅ No data leaves your machine except to The Racing API
- ✅ Credentials are stored server-side, not in browser code

### Don't commit secrets!

The `.gitignore` file already excludes:
- `.env` files
- `proxy-server.js` is committed but uses environment variables in production

## 📦 Production Deployment

For production, deploy the proxy to a hosting service:

### Option 1: Heroku

```bash
# Add Node.js buildpack
heroku create your-racing-proxy
heroku config:set API_USERNAME=your-username
heroku config:set API_PASSWORD=your-password
git push heroku main
```

Update `.env.production`:
```env
VITE_USE_PROXY=true
VITE_PROXY_URL=https://your-racing-proxy.herokuapp.com/api
```

### Option 2: Railway

1. Create a new project on Railway
2. Connect your repository
3. Set environment variables
4. Deploy

### Option 3: Vercel Serverless Functions

Convert `proxy-server.js` to a Vercel serverless function in `api/proxy.js`.

## 🆘 Still Having Issues?

1. Check the **API Test** tab in the app - it shows detailed error messages
2. Look at the proxy server terminal - it logs all requests
3. Open browser DevTools (F12) → Network tab to see failed requests
4. Review the detailed guides:
   - `PROXY_SETUP.md` - Comprehensive setup guide
   - `BACKEND_PROXY_GUIDE.md` - Technical implementation details

## 💡 Tips

- Keep the proxy terminal visible so you can see requests being logged
- The API Test tab is your best friend - use it to diagnose issues
- Proxy runs on port 3001, Spark app on 5173 - both must be running
- Environment variables only load at startup - restart after changes
- The proxy automatically handles authentication - you don't need to manage tokens

## 📚 Additional Resources

- [The Racing API Documentation](https://www.theracingapi.com/documentation)
- [CORS Explained](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)
- [Environment Variables in Vite](https://vitejs.dev/guide/env-and-mode.html)

---

**Ready to race?** 🏇 Start both servers and begin analyzing races with AI!
