'use strict';
const path = require('path');
const fs = require('fs');

const VIDEO_NAME = /^[A-Za-z0-9_-]{1,80}$/;
const ENVIRONMENT = /^[a-z][a-z_]{0,31}$/;
const OBJECT_NAME = /^[a-z][a-z ]{0,31}$/;
const COLORS = new Set([
  'red', 'green', 'blue', 'yellow', 'cyan', 'magenta', 'black', 'white', 'gray', 'orange',
  'pink', 'purple', 'brown', 'lime', 'teal', 'olive', 'navy', 'maroon', 'gold', 'silver',
]);
const PROXIMITY = new Set(['near', 'middle', 'far']);

// Ruta real de la carpeta de resultados de un video, o null si no es segura.
function resolveVideoFolder(baseFolder, name) {
  if (typeof name !== 'string' || !VIDEO_NAME.test(name)) return null;
  try {
    const base = fs.realpathSync(baseFolder);
    const target = fs.realpathSync(path.join(base, name));
    if (path.dirname(target) !== base || !fs.statSync(target).isDirectory()) return null;
    return target;
  } catch {
    return null;
  }
}

// Acepta el valor suelto o el primero de un arreglo (formato que envia la interfaz).
function field(value, test) {
  const single = Array.isArray(value) ? value[0] : value;
  if (single === undefined || single === null || single === '') return { ok: true, value: null };
  return { ok: typeof single === 'string' && test(single), value: single };
}

// Devuelve el cuerpo para el API o null si la consulta no es valida.
function buildQuery(body) {
  if (!body || typeof body !== 'object' || ![1, 2, 3].includes(body.type)) return null;
  const fields = {
    video_name: field(body.video_name, (v) => VIDEO_NAME.test(v)),
    environment_type: field(body.environment_type, (v) => ENVIRONMENT.test(v)),
    object_name: field(body.object_name, (v) => OBJECT_NAME.test(v)),
    color: field(body.color, (v) => COLORS.has(v)),
    proximity: field(body.proximity, (v) => PROXIMITY.has(v)),
  };
  if (Object.values(fields).some((item) => !item.ok)) return null;
  const query = { type: body.type };
  for (const [key, item] of Object.entries(fields)) query[key] = item.value;
  if (query.type === 1 && !query.environment_type) return null;
  if (query.type !== 1 && !query.object_name) return null;
  return query;
}

module.exports = { VIDEO_NAME, resolveVideoFolder, buildQuery };
