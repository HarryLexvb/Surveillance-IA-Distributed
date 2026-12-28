'use strict';
const path = require('path');

const LOOPBACK = new Set(['127.0.0.1', 'localhost', '::1', '[::1]']);

function positiveInt(value, fallback, name) {
  if (value === undefined || value === '') return fallback;
  const number = Number(value);
  if (!Number.isInteger(number) || number <= 0) throw new Error(`${name} debe ser un entero positivo`);
  return number;
}

// Devuelve null si no se configuro. Una URL invalida detiene el arranque.
function parseApiUrl(value) {
  if (!value) return null;
  const url = new URL(value);
  const localHttp = url.protocol === 'http:' && LOOPBACK.has(url.hostname);
  if (url.protocol !== 'https:' && !localHttp) throw new Error('API_URL debe usar https (http solo para loopback)');
  if (url.username || url.password || url.search || url.hash) {
    throw new Error('API_URL no debe contener credenciales, query ni fragmento');
  }
  return `${url.origin}${url.pathname.replace(/\/+$/, '')}/receive_characteristics`;
}

function parseOrigins(value) {
  const raw = value || 'http://localhost:3000,http://127.0.0.1:3000';
  const origins = raw.split(',').map((item) => item.trim()).filter(Boolean);
  for (const origin of origins) {
    if (origin === '*' || new URL(origin).origin !== origin) {
      throw new Error('ALLOWED_ORIGINS debe listar origenes exactos, sin comodines');
    }
  }
  return origins;
}

function loadConfig(env = process.env) {
  const host = env.HOST || '127.0.0.1';
  // El backend no tiene autenticacion de usuarios: nunca se expone en la red.
  if (!LOOPBACK.has(host)) throw new Error('El backend web solo puede escuchar en loopback');
  const root = path.join(__dirname, '..');
  return {
    host,
    port: positiveInt(env.PORT, 5000, 'PORT'),
    origins: parseOrigins(env.ALLOWED_ORIGINS),
    apiUrl: parseApiUrl(env.API_URL),
    apiKey: env.API_KEY || null,
    uploadFolder: path.join(root, 'uploads'),
    outputFolder: path.join(root, 'detections'),
    maxUploadBytes: positiveInt(env.MAX_UPLOAD_MB, 100, 'MAX_UPLOAD_MB') * 1024 * 1024,
    maxStoredVideos: positiveInt(env.MAX_STORED_VIDEOS, 20, 'MAX_STORED_VIDEOS'),
    maxConcurrentUploads: 2,
    scanTimeoutMs: positiveInt(env.SCAN_TIMEOUT_SECONDS, 600, 'SCAN_TIMEOUT_SECONDS') * 1000,
    pythonBin: env.PYTHON_BIN || 'python',
  };
}

module.exports = { loadConfig, parseApiUrl, parseOrigins, LOOPBACK };
