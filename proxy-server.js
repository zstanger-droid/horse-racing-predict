#!/usr/bin/env node

/**
 * Racing API Proxy Server
 * 
 * A simple Express server that proxies requests to The Racing API,
 * bypassing CORS restrictions that block browser-based requests.
 * 
 * Setup:
 * 1. npm install express cors
 * 2. node proxy-server.js
 * 3. Set VITE_USE_PROXY=true in your .env file
 * 
 * See BACKEND_PROXY_GUIDE.md for full documentation.
 */

const http = require('http');
const https = require('https');
const url = require('url');

const PORT = process.env.PORT || 3001;
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || '*';

const API_BASE_URL = 'api.theracingapi.com';
const API_USERNAME = 'UBIeJUiwIvVmo7BQLIP2nlem';
const API_PASSWORD = 'UHBxm5l0SwmMcde9Asi6LCmA';

const credentials = Buffer.from(`${API_USERNAME}:${API_PASSWORD}`).toString('base64');

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', ALLOWED_ORIGIN);
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const parsedUrl = url.parse(req.url);
  
  if (parsedUrl.pathname === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'ok',
      message: 'Racing API Proxy Server is running',
      timestamp: new Date().toISOString()
    }));
    return;
  }

  if (parsedUrl.pathname === '/' || parsedUrl.pathname === '/api') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'ok',
      message: 'Racing API Proxy Server',
      endpoints: {
        health: '/health',
        racecards: '/api/racecards',
        raceDetails: '/api/racecards/:raceId/standard',
        horseData: '/api/horses/:horseId/standard',
        jockeyData: '/api/jockeys/:jockeyId/results',
        trainerData: '/api/trainers/:trainerId/results'
      }
    }));
    return;
  }

  const apiPath = parsedUrl.pathname.replace('/api', '');
  
  if (!apiPath || apiPath === '/') {
    res.writeHead(400, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Invalid API path' }));
    return;
  }

  const options = {
    hostname: API_BASE_URL,
    path: `/v1${apiPath}${parsedUrl.search || ''}`,
    method: req.method,
    headers: {
      'Authorization': `Basic ${credentials}`,
      'Content-Type': 'application/json',
    }
  };

  const proxyReq = https.request(options, (proxyRes) => {
    res.writeHead(proxyRes.statusCode, {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
    });

    proxyRes.pipe(res);
  });

  proxyReq.on('error', (error) => {
    console.error('Proxy request error:', error);
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      error: 'Proxy Error',
      message: error.message
    }));
  });

  if (req.method === 'POST' || req.method === 'PUT') {
    req.pipe(proxyReq);
  } else {
    proxyReq.end();
  }
});

server.listen(PORT, () => {
  console.log('');
  console.log('🚀 Racing API Proxy Server');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log(`📡 Server running on http://localhost:${PORT}`);
  console.log(`🔗 Proxying requests to https://${API_BASE_URL}/v1`);
  console.log(`🔒 Credentials: ${API_USERNAME.substring(0, 10)}...`);
  console.log(`✅ CORS enabled for: ${ALLOWED_ORIGIN}`);
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('');
  console.log('Test endpoints:');
  console.log(`  Health check:  http://localhost:${PORT}/health`);
  console.log(`  Racecards:     http://localhost:${PORT}/api/racecards`);
  console.log('');
  console.log('To use with your Spark app:');
  console.log('  1. Create a .env file with:');
  console.log('     VITE_USE_PROXY=true');
  console.log(`     VITE_PROXY_URL=http://localhost:${PORT}/api`);
  console.log('  2. Restart your Spark app');
  console.log('');
  console.log('Press Ctrl+C to stop the server');
  console.log('');
});

process.on('SIGINT', () => {
  console.log('\n👋 Shutting down proxy server...');
  server.close(() => {
    console.log('✅ Server stopped');
    process.exit(0);
  });
});
