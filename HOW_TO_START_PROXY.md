# 🚀 PROXY SERVER STARTUP GUIDE

## TL;DR - Start in 30 Seconds

```bash
# Open a new terminal and run:
node proxy-server.js

# Keep it open. Done! ✓
```

---

## What This Does

The `proxy-server.js` file creates a local backend server that:

1. ✅ Runs on your computer at `http://localhost:3001`
2. ✅ Receives requests from your browser app
3. ✅ Forwards them to The Racing API with authentication
4. ✅ Sends the response back to your browser
5. ✅ Bypasses CORS restrictions that block direct browser access

---

## Step-by-Step Instructions

### 1. Start the Proxy

Open a **new terminal window** in your project directory and run:

```bash
node proxy-server.js
```

### 2. Verify It's Running

You should see output like this:

```
🚀 Racing API Proxy Server
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📡 Server running on http://localhost:3001
🔗 Proxying requests to https://api.theracingapi.com/v1
🔒 Authentication: UBIeJUiw...
✅ CORS enabled for: *
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎯 Next Steps:
   1. Keep this terminal open
   2. Open a new terminal
   3. Run: npm run dev
   4. Open browser and test in the API Test tab

✨ Requests will be logged below...
```

### 3. Test the Connection

Open your browser and visit: **http://localhost:3001/health**

You should see:
```json
{
  "status": "ok",
  "message": "Racing API Proxy Server is running",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "requestsProcessed": 0
}
```

### 4. Use the App

1. Your Spark app is already configured (via `.env` file)
2. Open the app in your browser
3. Go to the **API Test** tab
4. Click **"Run API Connection Tests"**
5. All tests should pass! ✅

---

## How to Stop the Proxy

Press `Ctrl+C` in the terminal where the proxy is running.

You'll see:
```
👋 Shutting down proxy server...
📊 Total requests processed: 42
✅ Server stopped
```

---

## Troubleshooting

### "Cannot find module 'express'"

**You don't need Express!** The included `proxy-server.js` uses only Node.js built-in modules.

Just run:
```bash
node proxy-server.js
```

### "Port 3001 already in use"

Another process is using port 3001. Use a different port:

```bash
PORT=3002 node proxy-server.js
```

Then update your `.env` file:
```env
VITE_PROXY_URL=http://localhost:3002/api
```

And restart your Spark app.

### "Connection Refused" in the App

Make sure:
1. ✅ The proxy server is running (check the terminal)
2. ✅ You see the "Server running" message
3. ✅ You're on the correct port (default: 3001)
4. ✅ The `.env` file exists with `VITE_USE_PROXY=true`

### Browser Shows CORS Errors

This means the proxy isn't running or the app can't reach it.

**Solution:**
1. Check the proxy terminal - is it still running?
2. Try visiting http://localhost:3001/health in your browser
3. If that works, restart your Spark app

---

## Alternative Startup Scripts

### Mac/Linux

```bash
chmod +x start-proxy.sh
./start-proxy.sh
```

This script:
- Checks if Node.js is installed
- Creates the `.env` file if needed
- Starts the proxy server
- Shows helpful instructions

### Windows

```batch
start-proxy.bat
```

Same as the shell script but for Windows.

---

## Configuration

The proxy is configured via environment variables:

```bash
# Port for the proxy server
PORT=3001

# Which origins can access the proxy
ALLOWED_ORIGIN=*

# Racing API credentials (already set)
API_USERNAME=UBIeJUiwIvVmo7BQLIP2nlem
API_PASSWORD=UHBxm5l0SwmMcde9Asi6LCmA
```

For local development, the defaults work perfectly.

---

## What Gets Logged

The proxy logs each request:

```
[1] GET /racecards
[1] 200 423ms

[2] GET /racecards/abc123/standard
[2] 200 156ms

[3] GET /horses/xyz789/standard
[3] 200 234ms
```

This helps you see:
- Request number
- HTTP method and path
- Response status code
- Response time in milliseconds

---

## Production Deployment

For production, deploy the proxy to a hosting service:

- **Heroku**: `git push heroku main`
- **Railway**: Connect GitHub repo
- **Vercel**: Deploy as serverless function
- **Fly.io**: `fly deploy`

See **BACKEND_PROXY_GUIDE.md** for detailed deployment instructions.

---

## How the Flow Works

```
┌─────────────┐         ┌─────────────────┐         ┌──────────────────┐
│   Browser   │         │  Proxy Server   │         │  The Racing API  │
│   (Spark)   │         │  (localhost)    │         │   (External)     │
└──────┬──────┘         └────────┬────────┘         └────────┬─────────┘
       │                         │                           │
       │  GET /api/racecards     │                           │
       ├────────────────────────►│                           │
       │                         │  GET /v1/racecards        │
       │                         │  + Basic Auth             │
       │                         ├──────────────────────────►│
       │                         │                           │
       │                         │  ◄────────────────────────┤
       │                         │  { racecards: [...] }     │
       │  ◄──────────────────────┤  + CORS headers           │
       │  { racecards: [...] }   │                           │
       │                         │                           │
```

**Key Points:**
- Browser only talks to localhost (no CORS issues)
- Proxy adds authentication headers
- Proxy adds CORS headers to response
- API credentials never exposed to browser

---

## Security Notes

### Local Development ✅

- Proxy runs on `localhost` (only accessible from your computer)
- API credentials stored in proxy code (not in browser)
- Completely secure for local testing

### Production 🔒

For production deployment:
- Use environment variables for credentials
- Set `ALLOWED_ORIGIN` to your app's domain
- Use HTTPS for the proxy
- Consider rate limiting
- Add logging and monitoring

---

## Need More Help?

- **Quick Start**: See **START_HERE.md**
- **Full Documentation**: See **README.md**
- **Technical Details**: See **BACKEND_PROXY_GUIDE.md**
- **API Issues**: Check The Racing API documentation
- **In-App Help**: Go to the "API Test" tab

---

## Summary

✅ **Start the proxy**: `node proxy-server.js`
✅ **Keep it running**: Don't close that terminal
✅ **Test the connection**: API Test tab in the app
✅ **Start analyzing**: Click "Analyze All Races"

**That's it!** 🏇

The proxy handles all the technical complexity. You just need to keep it running while using the app.
