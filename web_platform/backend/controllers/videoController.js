'use strict';
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const multer = require('multer');
const { VIDEO_NAME, resolveVideoFolder, buildQuery } = require('../lib/validation');

const VIDEO_TYPES = {
  '.mp4': ['video/mp4'],
  '.mov': ['video/quicktime', 'video/mp4'],
  '.avi': ['video/x-msvideo', 'video/avi', 'video/msvideo'],
};
const MAX_RESULT_BYTES = 1024 * 1024;
const CHILD_ENV = [
  'PATH', 'Path', 'PATHEXT', 'SYSTEMROOT', 'SystemRoot', 'HOME', 'USERPROFILE', 'APPDATA',
  'LOCALAPPDATA', 'TEMP', 'TMP', 'LANG', 'VIRTUAL_ENV', 'OPENAI_API_KEY',
];

function hasVideoSignature(filePath, extension) {
  const header = Buffer.alloc(12);
  const handle = fs.openSync(filePath, 'r');
  try {
    if (fs.readSync(handle, header, 0, 12, 0) < 12) return false;
  } finally {
    fs.closeSync(handle);
  }
  if (extension === '.avi') {
    return header.toString('latin1', 0, 4) === 'RIFF' && header.toString('latin1', 8, 12) === 'AVI ';
  }
  return ['ftyp', 'moov', 'mdat', 'wide', 'free'].includes(header.toString('latin1', 4, 8));
}

function storedVideos(folder) {
  return fs.readdirSync(folder).filter((name) => Object.hasOwn(VIDEO_TYPES, path.extname(name)));
}

function createController(config, { httpPost, spawn }) {
  fs.mkdirSync(config.uploadFolder, { recursive: true });
  fs.mkdirSync(config.outputFolder, { recursive: true });

  let activeUploads = 0;
  let scanning = false;

  const upload = multer({
    storage: multer.diskStorage({
      destination: (req, file, cb) => cb(null, config.uploadFolder),
      // El nombre lo genera el servidor; el del cliente solo aporta la extension validada.
      filename: (req, file, cb) => cb(null, crypto.randomUUID() + path.extname(file.originalname).toLowerCase()),
    }),
    limits: { fileSize: config.maxUploadBytes, files: 1, fields: 0, parts: 1 },
    fileFilter: (req, file, cb) => {
      const allowed = VIDEO_TYPES[path.extname(file.originalname).toLowerCase()];
      if (allowed && allowed.includes(file.mimetype)) return cb(null, true);
      const error = new Error('unsupported');
      error.code = 'UNSUPPORTED_TYPE';
      return cb(error);
    },
  }).single('video');

  function uploadVideo(req, res) {
    if (activeUploads >= config.maxConcurrentUploads) return res.status(429).json({ message: 'Too many uploads' });
    if (storedVideos(config.uploadFolder).length >= config.maxStoredVideos) {
      return res.status(507).json({ message: 'Video storage limit reached' });
    }
    activeUploads += 1;
    return upload(req, res, (error) => {
      activeUploads -= 1;
      if (error) {
        if (error.code === 'LIMIT_FILE_SIZE') return res.status(413).json({ message: 'Video is too large' });
        if (error.code === 'UNSUPPORTED_TYPE') return res.status(415).json({ message: 'Unsupported video type' });
        return res.status(400).json({ message: 'Error uploading video' });
      }
      if (!req.file) return res.status(400).json({ message: 'No video received' });
      const extension = path.extname(req.file.filename);
      if (!hasVideoSignature(req.file.path, extension)) {
        fs.unlinkSync(req.file.path);
        return res.status(415).json({ message: 'Unsupported video type' });
      }
      return res.status(200).json({
        message: 'Video uploaded successfully',
        videoId: path.basename(req.file.filename, extension),
      });
    });
  }

  function scanVideos(req, res) {
    if (scanning) return res.status(409).json({ message: 'A scan is already running' });
    scanning = true;

    const scriptPath = path.join(__dirname, '..', 'python', 'scanner.py');
    const env = { PYTHONIOENCODING: 'utf-8' };
    for (const name of CHILD_ENV) if (process.env[name] !== undefined) env[name] = process.env[name];

    let done = false;
    const finish = (status, body) => {
      if (done) return;
      done = true;
      scanning = false;
      clearTimeout(timer);
      res.status(status).json(body);
    };

    const child = spawn(config.pythonBin, [scriptPath, config.uploadFolder, config.outputFolder], {
      env,
      shell: false,
      stdio: 'ignore',
    });
    const timer = setTimeout(() => {
      child.kill('SIGKILL');
      finish(504, { message: 'Scan timed out' });
    }, config.scanTimeoutMs);

    child.on('error', () => {
      console.error('Scan process could not start');
      finish(500, { message: 'Error during scanning' });
    });
    child.on('close', (code) => {
      if (code !== 0) {
        console.error(`Scan process exited with code ${code}`);
        return finish(500, { message: 'Error during scanning' });
      }
      const names = storedVideos(config.uploadFolder).map((name) => path.basename(name, path.extname(name)));
      return finish(200, { message: 'Scan completed successfully', results: names.map((name) => `Processed: ${name}`) });
    });
    return undefined;
  }

  async function makeQuery(req, res) {
    const query = buildQuery(req.body);
    if (!query) return res.status(400).json({ error: 'Consulta no valida' });
    if (!config.apiUrl) return res.status(503).json({ error: 'API_URL no esta configurada' });
    try {
      const headers = config.apiKey ? { 'X-API-Key': config.apiKey } : {};
      const response = await httpPost(config.apiUrl, query, {
        headers,
        timeout: 30000,
        maxRedirects: 0,
        maxContentLength: MAX_RESULT_BYTES,
        proxy: false,
      });
      if (!Array.isArray(response.data)) throw new Error('unexpected response');
      return res.status(200).json(response.data);
    } catch (error) {
      // Nunca registrar el objeto error: incluye cabeceras y cuerpo.
      console.error(`Error al consultar el API (${error.response?.status || error.code || 'sin respuesta'})`);
      return res.status(502).json({ error: 'Error al procesar la consulta' });
    }
  }

  function getScanResults(req, res) {
    const folder = resolveVideoFolder(config.outputFolder, req.params.videoName);
    if (!folder) return res.status(404).json({ message: 'No results found for video' });

    const results = [];
    const entries = fs.readdirSync(folder, { withFileTypes: true }).filter((entry) => entry.isFile());
    for (const entry of entries) {
      const isJson = entry.name.endsWith('escenario_analysis.json');
      if (!isJson && !entry.name.endsWith('.txt')) continue;
      const filePath = path.join(folder, entry.name);
      if (fs.statSync(filePath).size > MAX_RESULT_BYTES) continue;
      const content = fs.readFileSync(filePath, 'utf-8');
      if (!isJson) {
        results.push({ type: 'txt', fileName: entry.name, content });
        continue;
      }
      try {
        const { scene } = JSON.parse(content);
        results.push({ type: 'json', fileName: entry.name, scene });
      } catch {
        console.error('Archivo de analisis con JSON no valido');
      }
    }
    if (results.length === 0) return res.status(404).json({ message: 'No results found for video' });
    return res.json({ results });
  }

  function getVideosList(req, res) {
    const videos = fs
      .readdirSync(config.outputFolder, { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && VIDEO_NAME.test(entry.name))
      .map((entry) => entry.name);
    res.json({ videos });
  }

  return { uploadVideo, scanVideos, makeQuery, getScanResults, getVideosList };
}

module.exports = { createController };
