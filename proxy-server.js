#!/usr/bin/env node

/**
 * Racing API Proxy Server
 * 
 * A lightweight Node.js + Express proxy that forwards requests securely 
 * and bypasses CORS restrictions for The Racing API.
 * 
 * QUICK START:
 * 1. node proxy-server.js
 * 2. npm run dev (in another terminal)
 * 3. Done! The app will automatically configure itself.
 * 
 * See QUICKSTART.md for detailed setup instructions.
 */

const http = require('http');
const https = require('https');
const url = require('url');

const PORT = process.env.PORT || 3001;
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || '*';

const API_BASE_URL = 'api.theracingapi.com';
const API_USERNAME = process.env.API_USERNAME || 'UBIeJUiwIvVmo7BQLIP2nlem';
const API_PASSWORD = process.env.API_PASSWORD || 'UHBxm5l0SwmMcde9Asi6LCmA';

const credentials = Buffer.from(`${API_USERNAME}:${API_PASSWORD}`).toString('base64');

let requestCount = 0;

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
      timestamp: new Date().toISOString(),
      requestsProcessed: requestCount
    }));
    return;
  }

  if (parsedUrl.pathname === '/' || parsedUrl.pathname === '/api') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'ok',
      message: 'Racing API Proxy Server',
      version: '1.0.0',
      endpoints: {
        health: '/health',
        racecards: '/api/racecards',
        raceDetails: '/api/racecards/:raceId/standard',
        horseData: '/api/horses/:horseId/standard',
        jockeyData: '/api/jockeys/:jockeyId/results',
        trainerData: '/api/trainers/:trainerId/results'
      },
      usage: {
        totalRequests: requestCount
      }
    }));
    return;
  }

  const apiPath = parsedUrl.pathname.replace('/api', '');
  
  if (!apiPath || apiPath === '/') {
    res.writeHead(400, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ 
      error: 'Invalid API path',
      hint: 'Use /api/racecards or other valid endpoints'
    }));
    return;
  }

  requestCount++;
  const requestId = requestCount;
  const startTime = Date.now();

  console.log(`[${requestId}] ${req.method} ${apiPath}${parsedUrl.search || ''}`);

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
    const duration = Date.now() - startTime;
    console.log(`[${requestId}] ${proxyRes.statusCode} ${duration}ms`);

    res.writeHead(proxyRes.statusCode, {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
    });

    proxyRes.pipe(res);
  });

  proxyReq.on('error', (error) => {
    const duration = Date.now() - startTime;
    console.error(`[${requestId}] ERROR ${duration}ms:`, error.message);
    
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      error: 'Proxy Error',
      message: error.message,
      requestId: requestId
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
  console.log(`🔒 Authentication: ${API_USERNAME.substring(0, 8)}...`);
  console.log(`✅ CORS enabled for: ${ALLOWED_ORIGIN}`);
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('');
  console.log('📋 Quick Test:');
  console.log(`   curl http://localhost:${PORT}/health`);
  console.log('');
  console.log('🎯 Next Steps:');
  console.log('   1. Keep this terminal open');
  console.log('   2. Open a new terminal');
  console.log('   3. Run: npm run dev');
  console.log('   4. Open browser and test in the API Test tab');
  console.log('');
  console.log('📚 Documentation:');
  console.log('   • QUICKSTART.md - Quick setup guide');
  console.log('   • PROXY_SETUP.md - Detailed troubleshooting');
  console.log('');
  console.log('✨ Requests will be logged below...');
  console.log('');
});

process.on('SIGINT', () => {
  console.log('');
  console.log('👋 Shutting down proxy server...');
  console.log(`📊 Total requests processed: ${requestCount}`);
  server.close(() => {
    console.log('✅ Server stopped');
    process.exit(0);
  });
});

process.on('uncaughtException', (error) => {
  console.error('');
  console.error('❌ Uncaught Exception:', error.message);
  console.error('');
  if (error.code === 'EADDRINUSE') {
    console.error(`⚠️  Port ${PORT} is already in use.`);
    console.error('');
    console.error('Solutions:');
    console.error(`   1. Stop the other process using port ${PORT}`);
    console.error(`   2. Or use a different port: PORT=3002 node proxy-server.js`);
    console.error('');
  }
  process.exit(1);
});
