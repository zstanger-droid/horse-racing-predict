# Backend Proxy Server Guide

## Problem: CORS Blocking Browser Access

The Racing API blocks direct browser requests due to CORS (Cross-Origin Resource Sharing) security policies. This is intentional and standard practice for production APIs to prevent credential exposure and abuse.

## Solution: Backend Proxy Server

A backend proxy server acts as an intermediary between your browser application and The Racing API. The server:
1. Securely stores API credentials (never exposed to browser)
2. Receives requests from your frontend
3. Forwards requests to The Racing API with proper authentication
4. Returns data back to your frontend

---

## Implementation Options

### Option 1: Simple Node.js Express Server (Recommended)

Create a simple Express server that proxies requests to The Racing API.

#### Setup

```bash
# Create a new directory for your backend
mkdir racing-api-proxy
cd racing-api-proxy
npm init -y
npm install express cors dotenv node-fetch
```

#### Create `.env` file

```env
RACING_API_USERNAME=UBIeJUiwIvVmo7BQLIP2nlem
RACING_API_PASSWORD=UHBxm5l0SwmMcde9Asi6LCmA
PORT=3001
ALLOWED_ORIGIN=http://localhost:5173
```

#### Create `server.js`

```javascript
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = process.env.PORT || 3001;

const API_BASE_URL = 'https://api.theracingapi.com/v1';
const API_USERNAME = process.env.RACING_API_USERNAME;
const API_PASSWORD = process.env.RACING_API_PASSWORD;

// CORS configuration
app.use(cors({
  origin: process.env.ALLOWED_ORIGIN || 'http://localhost:5173',
  credentials: true
}));

app.use(express.json());

// Helper function to create auth headers
function getAuthHeaders() {
  const credentials = Buffer.from(`${API_USERNAME}:${API_PASSWORD}`).toString('base64');
  return {
    'Authorization': `Basic ${credentials}`,
    'Content-Type': 'application/json',
  };
}

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Proxy server is running' });
});

// Proxy endpoint for racecards
app.get('/api/racecards', async (req, res) => {
  try {
    const response = await fetch(`${API_BASE_URL}/racecards`, {
      headers: getAuthHeaders(),
    });

    const data = await response.json();
    
    if (!response.ok) {
      return res.status(response.status).json({
        error: 'API Error',
        message: data.message || 'Failed to fetch racecards',
        statusCode: response.status
      });
    }

    res.json(data);
  } catch (error) {
    console.error('Error fetching racecards:', error);
    res.status(500).json({
      error: 'Server Error',
      message: error.message
    });
  }
});

// Proxy endpoint for race details
app.get('/api/racecards/:raceId/standard', async (req, res) => {
  try {
    const { raceId } = req.params;
    const response = await fetch(`${API_BASE_URL}/racecards/${raceId}/standard`, {
      headers: getAuthHeaders(),
    });

    const data = await response.json();
    
    if (!response.ok) {
      return res.status(response.status).json({
        error: 'API Error',
        message: data.message || 'Failed to fetch race details',
        statusCode: response.status
      });
    }

    res.json(data);
  } catch (error) {
    console.error('Error fetching race details:', error);
    res.status(500).json({
      error: 'Server Error',
      message: error.message
    });
  }
});

// Proxy endpoint for horse data
app.get('/api/horses/:horseId/standard', async (req, res) => {
  try {
    const { horseId } = req.params;
    const response = await fetch(`${API_BASE_URL}/horses/${horseId}/standard`, {
      headers: getAuthHeaders(),
    });

    const data = await response.json();
    
    if (!response.ok) {
      return res.status(response.status).json({
        error: 'API Error',
        message: data.message || 'Failed to fetch horse data',
        statusCode: response.status
      });
    }

    res.json(data);
  } catch (error) {
    console.error('Error fetching horse data:', error);
    res.status(500).json({
      error: 'Server Error',
      message: error.message
    });
  }
});

// Proxy endpoint for jockey data
app.get('/api/jockeys/:jockeyId/results', async (req, res) => {
  try {
    const { jockeyId } = req.params;
    const response = await fetch(`${API_BASE_URL}/jockeys/${jockeyId}/results`, {
      headers: getAuthHeaders(),
    });

    const data = await response.json();
    
    if (!response.ok) {
      return res.status(response.status).json({
        error: 'API Error',
        message: data.message || 'Failed to fetch jockey data',
        statusCode: response.status
      });
    }

    res.json(data);
  } catch (error) {
    console.error('Error fetching jockey data:', error);
    res.status(500).json({
      error: 'Server Error',
      message: error.message
    });
  }
});

// Proxy endpoint for trainer data
app.get('/api/trainers/:trainerId/results', async (req, res) => {
  try {
    const { trainerId } = req.params;
    const response = await fetch(`${API_BASE_URL}/trainers/${trainerId}/results`, {
      headers: getAuthHeaders(),
    });

    const data = await response.json();
    
    if (!response.ok) {
      return res.status(response.status).json({
        error: 'API Error',
        message: data.message || 'Failed to fetch trainer data',
        statusCode: response.status
      });
    }

    res.json(data);
  } catch (error) {
    console.error('Error fetching trainer data:', error);
    res.status(500).json({
      error: 'Server Error',
      message: error.message
    });
  }
});

// Generic proxy endpoint (catch-all)
app.get('/api/*', async (req, res) => {
  try {
    const path = req.path.replace('/api', '');
    const response = await fetch(`${API_BASE_URL}${path}`, {
      headers: getAuthHeaders(),
    });

    const data = await response.json();
    
    if (!response.ok) {
      return res.status(response.status).json({
        error: 'API Error',
        message: data.message || 'Request failed',
        statusCode: response.status
      });
    }

    res.json(data);
  } catch (error) {
    console.error('Error proxying request:', error);
    res.status(500).json({
      error: 'Server Error',
      message: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Racing API Proxy Server running on http://localhost:${PORT}`);
  console.log(`📡 Proxying requests to ${API_BASE_URL}`);
  console.log(`🔒 Credentials loaded from environment variables`);
  console.log(`✅ CORS enabled for ${process.env.ALLOWED_ORIGIN}`);
});
```

#### Run the server

```bash
node server.js
```

#### Update Frontend Configuration

In your Spark app, update the API base URL to point to your proxy server:

```typescript
// src/lib/api.ts
const API_BASE_URL = import.meta.env.DEV 
  ? 'http://localhost:3001/api'  // Development: use proxy
  : 'https://your-deployed-proxy.com/api';  // Production: use deployed proxy
```

---

### Option 2: Cloudflare Workers (Serverless)

Deploy a serverless function on Cloudflare that acts as your proxy.

#### Create `worker.js`

```javascript
const API_BASE_URL = 'https://api.theracingapi.com/v1';
const API_USERNAME = 'UBIeJUiwIvVmo7BQLIP2nlem';
const API_PASSWORD = 'UHBxm5l0SwmMcde9Asi6LCmA';

function getAuthHeaders() {
  const credentials = btoa(`${API_USERNAME}:${API_PASSWORD}`);
  return {
    'Authorization': `Basic ${credentials}`,
    'Content-Type': 'application/json',
  };
}

function corsHeaders(origin) {
  return {
    'Access-Control-Allow-Origin': origin || '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
}

addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request));
});

async function handleRequest(request) {
  const url = new URL(request.url);
  const origin = request.headers.get('Origin');

  // Handle CORS preflight
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      headers: corsHeaders(origin)
    });
  }

  // Extract path after /api
  const path = url.pathname.replace('/api', '');
  
  if (!path || path === '/') {
    return new Response(JSON.stringify({ 
      status: 'ok', 
      message: 'Racing API Proxy is running' 
    }), {
      headers: {
        'Content-Type': 'application/json',
        ...corsHeaders(origin)
      }
    });
  }

  try {
    const apiUrl = `${API_BASE_URL}${path}${url.search}`;
    
    const response = await fetch(apiUrl, {
      headers: getAuthHeaders(),
    });

    const data = await response.text();
    
    return new Response(data, {
      status: response.status,
      headers: {
        'Content-Type': 'application/json',
        ...corsHeaders(origin)
      }
    });
  } catch (error) {
    return new Response(JSON.stringify({
      error: 'Proxy Error',
      message: error.message
    }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
        ...corsHeaders(origin)
      }
    });
  }
}
```

Deploy using Wrangler CLI:

```bash
npm install -g wrangler
wrangler publish
```

---

### Option 3: Vercel Serverless Functions

Create API routes in Vercel that proxy to The Racing API.

#### Create `api/racecards.js`

```javascript
export default async function handler(req, res) {
  const API_BASE_URL = 'https://api.theracingapi.com/v1';
  const API_USERNAME = process.env.RACING_API_USERNAME;
  const API_PASSWORD = process.env.RACING_API_PASSWORD;

  const credentials = Buffer.from(`${API_USERNAME}:${API_PASSWORD}`).toString('base64');
  
  try {
    const response = await fetch(`${API_BASE_URL}/racecards`, {
      headers: {
        'Authorization': `Basic ${credentials}`,
        'Content-Type': 'application/json',
      }
    });

    const data = await response.json();
    
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET');
    res.status(response.status).json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
```

---

## Testing Your Proxy

### Test with cURL

```bash
# Test health endpoint
curl http://localhost:3001/health

# Test racecards endpoint
curl http://localhost:3001/api/racecards

# Test specific race
curl http://localhost:3001/api/racecards/RACE_ID/standard
```

### Test from Browser Console

```javascript
fetch('http://localhost:3001/api/racecards')
  .then(r => r.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));
```

---

## Security Best Practices

1. **Never expose credentials in frontend code** - Always keep them in backend environment variables
2. **Use environment variables** - Store credentials in `.env` files (never commit to git)
3. **Implement rate limiting** - Protect your proxy from abuse
4. **Add authentication** - Consider adding API keys for your frontend to authenticate with your proxy
5. **Use HTTPS in production** - Always encrypt traffic between frontend and proxy
6. **Whitelist origins** - Only allow requests from your frontend domain

---

## Deployment Options

### Deploy Express Server

- **Heroku**: `git push heroku main`
- **Railway**: Connect GitHub repo and deploy
- **DigitalOcean App Platform**: Deploy from Git
- **AWS EC2**: Traditional server deployment

### Deploy Serverless

- **Vercel**: `vercel deploy`
- **Netlify Functions**: Deploy via Netlify CLI
- **AWS Lambda**: Use API Gateway + Lambda
- **Cloudflare Workers**: `wrangler publish`

---

## Environment Variables Setup

For production deployment, set these environment variables on your hosting platform:

```
RACING_API_USERNAME=UBIeJUiwIvVmo7BQLIP2nlem
RACING_API_PASSWORD=UHBxm5l0SwmMcde9Asi6LCmA
ALLOWED_ORIGIN=https://yourdomain.com
```

---

## Monitoring and Debugging

### Add Logging

```javascript
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});
```

### Track API Usage

```javascript
let requestCount = 0;

app.use((req, res, next) => {
  requestCount++;
  console.log(`Total requests: ${requestCount}`);
  next();
});
```

---

## Cost Considerations

- **Free Tiers Available**: Vercel, Netlify, Cloudflare Workers all offer generous free tiers
- **Scaling**: Serverless options scale automatically with usage
- **Express Server**: Fixed cost but requires server management

---

## Next Steps

1. Choose your preferred proxy implementation
2. Set up the proxy server locally
3. Test all endpoints work correctly
4. Update frontend API configuration
5. Deploy to production
6. Update ALLOWED_ORIGIN to your production domain

---

## Support

If you encounter issues:
- Check API credentials are correct
- Verify proxy server is running
- Confirm CORS headers are set properly
- Test Racing API directly with cURL to isolate issues
- Check Racing API documentation for any changes
