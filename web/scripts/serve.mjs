// Servidor estático mínimo para revisar el build como lo sirve Cloudflare:
// /ruta -> /ruta.html, /ruta/ -> /ruta/index.html, 404.html si no existe.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const root = new URL('../dist/client/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const port = Number(process.env.PORT ?? process.argv[2] ?? 4400);
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain', '.json': 'application/json' };

const exists = async (p) => (await stat(p).catch(() => null))?.isFile();

createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
  const candidates = [join(root, path), join(root, path + '.html'), join(root, path, 'index.html')];
  for (const file of candidates) {
    if (await exists(file)) {
      res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
      return res.end(await readFile(file));
    }
  }
  res.writeHead(404, { 'content-type': types['.html'] });
  res.end(await readFile(join(root, '404.html')).catch(() => 'No encontrado'));
}).listen(port, () => console.log(`http://localhost:${port}`));
