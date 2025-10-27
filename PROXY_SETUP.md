# 🚀 Proxy Server Setup Guide

## Why You Need a Proxy Server

The Racing API blocks direct browser requests due to CORS (Cross-Origin Resource Sharing) restrictions. A proxy server acts as a middleman:

```
Browser → Proxy Server → Racing API
   ↑                          ↓
   └──────── Response ─────────┘
```

## Quick Start (2 Steps)

### Step 1: Start the Proxy Server

Open a **new terminal** and run:

```bash
node proxy-server.js
```

You should see:
```
🚀 Racing API Proxy Server
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📡 Server running on http://localhost:3001
🔗 Proxying requests to https://api.theracingapi.com/v1
🔒 Credentials: UBIeJUiwIv...
✅ CORS enabled for: *
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

### Step 2: Configure Your Spark App

Create a `.env` file in the project root:

```bash
VITE_USE_PROXY=true
VITE_PROXY_URL=http://localhost:3001/api
```

Then restart your Spark app.

## Testing the Proxy

### Test 1: Health Check
```bash
curl http://localhost:3001/health
```

Expected response:
```json
{
  "status": "ok",
  "message": "Racing API Proxy Server is running",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### Test 2: Fetch Racecards
```bash
curl http://localhost:3001/api/racecards
```

Should return race data from The Racing API.

### Test 3: Use the API Test Panel

In your Spark app, go to the **API Test** tab and click **"Test Connection"**. You should see a success message with race data.

## Troubleshooting

### Problem: "Cannot connect to proxy server"

**Solution:** Make sure the proxy server is running in a separate terminal.

```bash
node proxy-server.js
```

Keep this terminal open while using the app.

### Problem: "EADDRINUSE: address already in use"

**Solution:** Port 3001 is already in use. Either:

1. Stop the other process using port 3001
2. Or change the port in `.env`:
   ```
   VITE_USE_PROXY=true
   VITE_PROXY_URL=http://localhost:3002/api
   ```
   And start the proxy with: `PORT=3002 node proxy-server.js`

### Problem: API returns 401 Unauthorized

**Solution:** The credentials in `proxy-server.js` may be incorrect. Update lines 25-26:

```javascript
const API_USERNAME = 'your-username';
const API_PASSWORD = 'your-password';
```

### Problem: "Failed to fetch"

**Solution:** Check that:
1. ✅ Proxy server is running (`node proxy-server.js`)
2. ✅ `.env` file exists with correct settings
3. ✅ You've restarted your Spark app after creating `.env`

## Running Both Servers Together

You need **two terminals**:

**Terminal 1 - Proxy Server:**
```bash
node proxy-server.js
```

**Terminal 2 - Spark App:**
```bash
npm run dev
```

## Production Deployment

For production, you'll need to:

1. Deploy the proxy server to a hosting service (Heroku, Railway, Vercel, etc.)
2. Update `.env` with your production proxy URL:
   ```
   VITE_USE_PROXY=true
   VITE_PROXY_URL=https://your-proxy.herokuapp.com/api
   ```

### Never commit your `.env` file to git!

The `.gitignore` already includes `.env`, but double-check your credentials are not in any committed files.

## How It Works

### Without Proxy (❌ Fails)
```
Browser → https://api.theracingapi.com/v1/racecards
         ↑
         CORS Error!
```

### With Proxy (✅ Works)
```
Browser → http://localhost:3001/api/racecards
             ↓ (adds auth headers, no CORS)
         https://api.theracingapi.com/v1/racecards
             ↓
         http://localhost:3001/api/racecards
             ↓
         Browser (success!)
```

## API Endpoints Available

All endpoints from The Racing API v1 are available through the proxy:

- `/api/racecards` - Today's race cards
- `/api/racecards/{race_id}/standard` - Detailed race info
- `/api/horses/{horse_id}/standard` - Horse details
- `/api/horses/{horse_id}/results` - Horse results
- `/api/jockeys/{jockey_id}/results` - Jockey stats
- `/api/trainers/{trainer_id}/results` - Trainer stats
- `/api/sires/{sire_id}/analysis/classes` - Sire analysis
- And many more...

## Security Notes

🔒 **Important:** The proxy server contains your API credentials. 

- ✅ Safe for local development
- ✅ Safe when deployed to a server you control
- ❌ Never expose it publicly without authentication
- ❌ Never commit credentials to public repositories

For production, consider:
- Adding rate limiting
- Adding authentication to the proxy itself
- Using environment variables for credentials
- Implementing request logging

## Need Help?

Check the API Test panel in your Spark app - it shows detailed error messages and connection status.
