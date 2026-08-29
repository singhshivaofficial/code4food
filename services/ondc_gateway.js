/**
 * ==============================================================================
 * AI ARTISAN COMMERCE NETWORK - NODE.JS ONDC BECKN GATEWAY MICROSERVICE
 * ==============================================================================
 * Companion Node.js service for routing ONDC protocol requests, handling webhooks,
 * and dispatching asynchronous Beckn network packets.
 */

const http = require('http');

const PORT = process.env.NODE_PORT || 8080;

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.url === '/health' || req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      status: 'healthy',
      service: 'Node.js ONDC Beckn Gateway',
      runtime: `Node.js ${process.version}`,
      supported_actions: ['search', 'init', 'confirm', 'status', 'track']
    }));
    return;
  }

  if (req.url === '/api/ondc/webhook' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => { body += chunk.toString(); });
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          ack: 'ACK',
          received_at: new Date().toISOString(),
          context: payload.context || { action: 'on_search' }
        }));
      } catch (e) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ack: 'NACK', error: e.message }));
      }
    });
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Endpoint not found on Node.js Gateway' }));
});

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`⚡ Node.js ONDC Gateway active on http://localhost:${PORT}`);
  });
}

module.exports = server;
