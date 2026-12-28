'use strict';
const path = require('path');
const childProcess = require('child_process');
const express = require('express');
const cors = require('cors');
const axios = require('axios');
const { loadConfig, LOOPBACK } = require('./lib/config');
const { createController } = require('./controllers/videoController');
const videoRoutes = require('./routes/video');

function createApp(config, dependencies = {}) {
  const app = express();
  app.disable('x-powered-by');

  // Frena DNS rebinding y peticiones de otras paginas (incluidos formularios).
  app.use((req, res, next) => {
    const hostname = String(req.headers.host || '').replace(/:\d+$/, '');
    if (!LOOPBACK.has(hostname)) return res.status(403).json({ error: 'Host no permitido' });
    const { origin } = req.headers;
    if (origin && !config.origins.includes(origin)) return res.status(403).json({ error: 'Origen no permitido' });
    return next();
  });
  app.use(cors({ origin: config.origins, methods: ['GET', 'POST'] }));
  app.use(express.json({ limit: '10kb' }));

  const controller = createController(config, {
    httpPost: dependencies.httpPost || axios.post,
    spawn: dependencies.spawn || childProcess.spawn,
  });
  app.use('/api/videos', videoRoutes(controller));

  app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    const status = error.status >= 400 && error.status < 500 ? error.status : 500;
    console.error(`Request failed with status ${status}`);
    return res.status(status).json({ error: 'Solicitud no valida' });
  });
  return app;
}

if (require.main === module) {
  require('dotenv').config({ path: path.join(__dirname, '.env'), quiet: true });
  const config = loadConfig();
  const server = createApp(config).listen(config.port, config.host, () => {
    console.log(`Backend running on http://${config.host}:${config.port}`);
  });
  server.headersTimeout = 15000;
  server.requestTimeout = 300000;
}

module.exports = { createApp };
