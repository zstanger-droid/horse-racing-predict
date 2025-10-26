# Quick Start: Running the Proxy Server

The Racing API blocks direct browser requests due to CORS security policies. This proxy server solves that problem.

## Why Do I Need This?

The API test panel will show CORS errors when trying to connect directly from the browser. A backend proxy server:
- Runs on your local machine (or server)
- Has no CORS restrictions
- Securely stores API credentials
- Forwards requests between your browser app and The Racing API

## Quick Start (Simple - No Dependencies)

The included `proxy-server.js` uses only Node.js built-in modules (no npm install needed).

### 1. Start the Proxy Server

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

### 2. Test the Proxy

Open your browser and visit: http://localhost:3001/health

You should see:
```json
{
  "status": "ok",
  "message": "Racing API Proxy Server is running"
}
```

### 3. Configure Your Spark App

Create a `.env` file in the project root:

```env
VITE_USE_PROXY=true
VITE_PROXY_URL=http://localhost:3001/api
```

### 4. Restart Your Spark App

```bash
# Stop the dev server (Ctrl+C) and restart it
npm run dev
```

### 5. Test the API Connection

Go to your app and click the "API Test" tab, then "Run API Connection Tests". 
The tests should now pass! ✅

---

## Alternative: Express Server (Better for Production)

If you need more features (better logging, rate limiting, etc.), use the Express version.

### Setup

```bash
# Install dependencies (one time only)
npm install express cors

# Or create a separate directory for the proxy
mkdir racing-proxy
cd racing-proxy
npm init -y
npm install express cors
```

Then copy the Express server code from `BACKEND_PROXY_GUIDE.md` and run it.

---

## Troubleshooting

### Port Already in Use

If port 3001 is already in use:

```bash
PORT=3002 node proxy-server.js
```

Then update your `.env`:
```env
VITE_PROXY_URL=http://localhost:3002/api
```

### Connection Refused

Make sure:
1. ✅ Proxy server is running (`node proxy-server.js`)
2. ✅ `.env` file exists with correct settings
3. ✅ You restarted the Spark app after creating `.env`

### Still Getting CORS Errors

Check that `VITE_USE_PROXY=true` is set in your `.env` file. The app needs this to know to use the proxy instead of direct API calls.

---

## Deployment

### For Production

See `BACKEND_PROXY_GUIDE.md` for full instructions on deploying to:
- Heroku
- Vercel
- Cloudflare Workers
- Railway
- AWS Lambda
- And more...

### Environment Variables

For production, set these on your hosting platform:
```
RACING_API_USERNAME=UBIeJUiwIvVmo7BQLIP2nlem
RACING_API_PASSWORD=UHBxm5l0SwmMcde9Asi6LCmA
ALLOWED_ORIGIN=https://yourdomain.com
```

---

## How It Works

```
Browser App                Proxy Server              Racing API
    │                            │                        │
    │  GET /api/racecards        │                        │
    ├──────────────────────────►│                        │
    │                            │  GET /v1/racecards     │
    │                            │  + Basic Auth          │
    │                            ├──────────────────────►│
    │                            │                        │
    │                            │  ◄──────────────────────┤
    │                            │  { racecards: [...] }  │
    │  ◄──────────────────────────┤                        │
    │  { racecards: [...] }      │                        │
```

Benefits:
- ✅ No CORS errors
- ✅ API credentials never exposed to browser
- ✅ Can add caching, rate limiting, logging
- ✅ Works with any frontend framework

---

## Next Steps

Once your proxy is running and tests pass:

1. Go to the "Analysis" tab
2. Click "Analyze All Races"
3. See AI-powered predictions! 🏇

---

## Support

- **Full Documentation**: See `BACKEND_PROXY_GUIDE.md`
- **API Issues**: Check The Racing API documentation
- **CORS Issues**: Make sure proxy is running and `.env` is configured
