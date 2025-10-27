# 🚀 Quick Start Guide - Horse Racing AI Predictor

## ⚡ Get Running in 2 Steps

### Step 1: Start the Proxy Server

Open a **NEW terminal window** and run:

```bash
node proxy-server.js
```

**Keep this terminal open!** You should see:

```
🚀 Racing API Proxy Server
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📡 Server running on http://localhost:3001
🔗 Proxying requests to https://api.theracingapi.com/v1
✅ CORS enabled
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

### Step 2: That's It! 

Your Spark app is already configured to use the proxy. The `.env` file has been created for you with:

```env
VITE_USE_PROXY=true
VITE_PROXY_URL=http://localhost:3001/api
```

If you need to restart your Spark app to pick up the config:

```bash
# Press Ctrl+C to stop, then:
npm run dev
```

---

## ✅ Testing the Connection

1. Open your app in the browser
2. Go to the **API Test** tab
3. Click **"Run API Connection Tests"**
4. All tests should pass! ✓

---

## 🎯 Using the App

Once connected:

1. **New Races** - Click to fetch today's live races from The Racing API
2. **Analysis** - Click "Analyze All Races" to get AI predictions
3. **Top 5 Picks** - View the highest confidence bets
4. **History** - Browse your previous analysis sessions

---

## 🔧 Troubleshooting

### "Connection Refused" or "Cannot connect to proxy"

**Problem:** The proxy server isn't running.

**Solution:** 
```bash
node proxy-server.js
```
Keep the terminal open!

### "Port 3001 already in use"

**Problem:** Another process is using port 3001.

**Solution:** Use a different port:
```bash
PORT=3002 node proxy-server.js
```

Then update `.env`:
```env
VITE_PROXY_URL=http://localhost:3002/api
```

And restart your Spark app.

### Still getting CORS errors?

**Make sure:**
1. ✅ Proxy server is running in a separate terminal
2. ✅ You see the "Server running" message
3. ✅ The `.env` file exists with `VITE_USE_PROXY=true`
4. ✅ You restarted your Spark app after creating `.env`

---

## 📁 Project Structure

```
/workspaces/spark-template/
├── proxy-server.js          ← Backend proxy (run this first!)
├── start-proxy.sh           ← Quick start script (Unix/Mac)
├── start-proxy.bat          ← Quick start script (Windows)
├── .env                     ← Configuration (already created)
├── src/
│   ├── App.tsx             ← Main application
│   ├── components/
│   │   ├── ApiTestPanel.tsx     ← Test your API connection here
│   │   ├── PredictionCard.tsx   ← Race predictions
│   │   └── ...
│   └── lib/
│       ├── api.ts          ← API client (auto-configured)
│       ├── analysis.ts     ← AI prediction logic
│       └── types.ts        ← TypeScript definitions
└── ...
```

---

## 🌟 Features

- **Live Racing Data** - Fetches real races from The Racing API
- **AI Predictions** - Advanced race analysis using GPT-4
- **Multi-Factor Analysis** - Form, speed, jockey stats, and more
- **Top 5 Best Bets** - Highest confidence picks across all races
- **History Tracking** - Save and review past analysis sessions
- **Beautiful UI** - Clean, modern interface with shadcn components

---

## 📚 Documentation

- **QUICKSTART.md** - Quick setup guide
- **PROXY_SETUP.md** - Detailed proxy configuration
- **BACKEND_PROXY_GUIDE.md** - Full deployment guide
- **PRD.md** - Product requirements and design decisions

---

## 🆘 Need Help?

1. Check the **API Test** tab in the app for connection diagnostics
2. Read **PROXY_SETUP.md** for detailed troubleshooting
3. Ensure your proxy terminal shows "Server running" message
4. Verify the `.env` file has the correct settings

---

## 🎉 Happy Racing! 🏇

Once your proxy is running and tests pass, you're ready to analyze races and find winning bets!
