import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, resolve, sep } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const PORT = Number(process.env.PORT) || 3000;
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
};

const NOT_FOUND_PAGE = join(ROOT, '404.html');
// No GitHub Pages o site fica em /Forja-/; localmente, na raiz.
const PAGES_BASE = '/Forja-/';

const resolveSafePath = (urlPath) => {
  const relative = normalize(decodeURIComponent(urlPath.split('?')[0])).replace(/^([/\\])+/, '');
  const absolute = join(ROOT, relative || 'index.html');
  return absolute.startsWith(ROOT + sep) ? absolute : null;
};

const sendNotFound = async (res) => {
  try {
    const page = (await readFile(NOT_FOUND_PAGE, 'utf8')).replaceAll(PAGES_BASE, '/');
    res.writeHead(404, { 'Content-Type': MIME_TYPES['.html'] }).end(page);
  } catch {
    res.writeHead(404).end('Not found');
  }
};

createServer(async (req, res) => {
  const filePath = resolveSafePath(req.url === '/' ? '/index.html' : req.url);
  if (!filePath) {
    res.writeHead(403).end('Forbidden');
    return;
  }
  try {
    const body = await readFile(filePath);
    res.writeHead(200, { 'Content-Type': MIME_TYPES[extname(filePath)] ?? 'application/octet-stream' }).end(body);
  } catch {
    await sendNotFound(res);
  }
}).listen(PORT, () => console.log(`FORJA rodando em http://localhost:${PORT}`));
