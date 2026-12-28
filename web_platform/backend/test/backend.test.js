'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const http = require('http');
const { EventEmitter } = require('events');
const { createApp } = require('../app');
const { loadConfig } = require('../lib/config');
const { buildQuery, resolveVideoFolder } = require('../lib/validation');

async function start(overrides = {}, dependencies = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sia-test-'));
  const config = {
    ...loadConfig({ API_URL: 'https://api.example.test' }),
    uploadFolder: path.join(root, 'uploads'),
    outputFolder: path.join(root, 'detections'),
    ...overrides,
  };
  const server = createApp(config, {
    httpPost: async () => {
      throw new Error('network disabled in tests');
    },
    ...dependencies,
  }).listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  const base = `http://127.0.0.1:${server.address().port}/api/videos`;
  return { config, root, base, server, close: () => server.close() };
}

function form(bytes, name, type) {
  const data = new FormData();
  data.append('video', new Blob([bytes], { type }), name);
  return data;
}

const MP4 = Buffer.concat([Buffer.from([0, 0, 0, 24]), Buffer.from('ftypisom'), Buffer.alloc(32)]);

test('configuracion: falla de forma segura', () => {
  assert.equal(loadConfig({}).host, '127.0.0.1');
  assert.equal(loadConfig({}).apiUrl, null);
  assert.throws(() => loadConfig({ HOST: '0.0.0.0' }));
  assert.throws(() => loadConfig({ API_URL: 'http://api.example.test' }));
  assert.throws(() => loadConfig({ API_URL: 'https://user:pass@api.example.test' }));
  assert.throws(() => loadConfig({ ALLOWED_ORIGINS: '*' }));
  assert.equal(loadConfig({ API_URL: 'http://127.0.0.1:1234/' }).apiUrl, 'http://127.0.0.1:1234/receive_characteristics');
});

test('consultas: rechaza inyeccion y caracteres de control', () => {
  const attacks = ["x' OR '1'='1", 'car; DROP TABLE objects', 'car\n--', 'car\\', 'car%s', 'a'.repeat(33)];
  for (const value of attacks) {
    assert.equal(buildQuery({ type: 2, object_name: value }), null, value);
    assert.equal(buildQuery({ type: 1, environment_type: [value] }), null, value);
    assert.equal(buildQuery({ type: 2, object_name: 'car', color: value }), null, value);
    assert.equal(buildQuery({ type: 2, object_name: 'car', proximity: value }), null, value);
  }
  assert.equal(buildQuery({ type: '1', environment_type: 'park' }), null);
  assert.equal(buildQuery({ type: 2, object_name: { toString: 'car' } }), null);
  assert.equal(buildQuery({ type: 2, object_name: 'potted plant', color: 'black' }).color, 'black');
});

test('rutas: no salen de la carpeta de resultados', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sia-path-'));
  const base = path.join(root, 'detections');
  fs.mkdirSync(path.join(base, 'video_1'), { recursive: true });
  fs.mkdirSync(path.join(root, 'secret'));
  assert.ok(resolveVideoFolder(base, 'video_1'));
  for (const name of ['..', '.', '../secret', '..\\secret', '%2e%2e', 'video_1/..', '', 'missing']) {
    assert.equal(resolveVideoFolder(base, name), null, name);
  }
  fs.symlinkSync(path.join(root, 'secret'), path.join(base, 'link'), 'junction');
  assert.equal(resolveVideoFolder(base, 'link'), null);
});

test('http: traversal, origen y host', async () => {
  const app = await start();
  try {
    assert.equal((await fetch(`${app.base}/results/..%2F..%2Fapp.js`)).status, 404);
    assert.equal((await fetch(`${app.base}/videos`, { headers: { Origin: 'https://evil.example' } })).status, 403);
    const allowed = await fetch(`${app.base}/videos`, { headers: { Origin: 'http://localhost:3000' } });
    assert.equal(allowed.headers.get('access-control-allow-origin'), 'http://localhost:3000');
    const rebinding = await new Promise((resolve) => {
      http.get(`${app.base}/videos`, { headers: { Host: 'evil.example' } }, (res) => resolve(res.statusCode));
    });
    assert.equal(rebinding, 403);
  } finally {
    app.close();
  }
});

test('uploads: nombre del servidor, tipo, firma, tamano y cuota', async () => {
  const app = await start({ maxUploadBytes: 1024, maxStoredVideos: 1 });
  const post = (body) => fetch(`${app.base}/upload`, { method: 'POST', body });
  try {
    assert.equal((await post(form(MP4, 'a.exe', 'video/mp4'))).status, 415);
    assert.equal((await post(form(MP4, 'a.mp4', 'text/html'))).status, 415);
    assert.equal((await post(form('<script></script>', 'a.mp4', 'video/mp4'))).status, 415);
    assert.equal((await post(form(Buffer.concat([MP4, Buffer.alloc(2048)]), 'a.mp4', 'video/mp4'))).status, 413);
    assert.deepEqual(fs.readdirSync(app.config.uploadFolder), []);

    const ok = await post(form(MP4, '../../evil name.mp4', 'video/mp4'));
    assert.equal(ok.status, 200);
    const body = await ok.json();
    assert.equal(body.filePath, undefined);
    assert.match(body.videoId, /^[0-9a-f-]{36}$/);
    assert.deepEqual(fs.readdirSync(app.config.uploadFolder), [`${body.videoId}.mp4`]);
    assert.equal((await post(form(MP4, 'b.mp4', 'video/mp4'))).status, 507);
  } finally {
    app.close();
  }
});

test('scan: uno a la vez y con tiempo maximo', async () => {
  let killed = 0;
  const spawn = () => Object.assign(new EventEmitter(), { kill: () => { killed += 1; } });
  const app = await start({ scanTimeoutMs: 100 }, { spawn });
  const post = () => fetch(`${app.base}/scan`, { method: 'POST' });
  try {
    const statuses = (await Promise.all([post(), post()])).map((res) => res.status).sort();
    assert.deepEqual(statuses, [409, 504]);
    assert.equal(killed, 1);
  } finally {
    app.close();
  }
});

test('make_query: valida antes de enviar y no filtra errores', async () => {
  const calls = [];
  const httpPost = async (url, body, options) => {
    calls.push({ url, body, options });
    return { data: [{ video_name: 'video_1' }] };
  };
  const app = await start({ apiKey: 'k'.repeat(32) }, { httpPost });
  const post = (body) =>
    fetch(`${app.base}/make_query`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  try {
    assert.equal((await post({ type: 1, environment_type: ["a' OR 1=1"] })).status, 400);
    assert.equal(calls.length, 0);
    assert.equal((await post({ type: 1, environment_type: ['park'], video_name: 'video_1' })).status, 200);
    assert.equal(calls[0].url, 'https://api.example.test/receive_characteristics');
    assert.equal(calls[0].options.headers['X-API-Key'], 'k'.repeat(32));
    assert.equal(calls[0].options.maxRedirects, 0);
  } finally {
    app.close();
  }
});
