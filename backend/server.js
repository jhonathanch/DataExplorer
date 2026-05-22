const http = require('http');
const client = require('prom-client');

const register = new client.Registry();
client.collectDefaultMetrics({ register });

const httpRequests = new client.Counter({
  name: 'http_requests_total',
  help: 'Total de solicitudes HTTP',
  labelNames: ['method', 'status'],
  registers: [register],
});

const httpDuration = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duración de solicitudes HTTP',
  registers: [register],
});

const INSTANCE = process.env.INSTANCE_ID || '1';

const server = http.createServer(async (req, res) => {
  const end = httpDuration.startTimer();
  if (req.url === '/metrics') {
    res.setHeader('Content-Type', register.contentType);
    res.end(await register.metrics());
    return;
  }
  httpRequests.inc({ method: req.method, status: 200 });
  end();
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({
    message: 'Hola desde DataExplorer',
    instance: `Backend ${INSTANCE}`,
    timestamp: new Date().toISOString()
  }));
});

server.listen(3000, () => console.log(`Backend ${INSTANCE} escuchando en :3000`));