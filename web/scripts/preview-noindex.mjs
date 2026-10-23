// Cierra a buscadores un build de vista previa (workers.dev) sin tocar el código de producción:
// añade X-Robots-Tag: noindex a todas las respuestas y un robots.txt que lo bloquea todo.
import { readFile, writeFile } from 'node:fs/promises';

const dir = new URL('../dist/client/', import.meta.url);
const headersFile = new URL('_headers', dir);

const actuales = await readFile(headersFile, 'utf8').catch(() => '');
if (!actuales.includes('X-Robots-Tag')) {
  await writeFile(headersFile, `/*\n  X-Robots-Tag: noindex, nofollow\n\n${actuales}`);
}
await writeFile(new URL('robots.txt', dir), 'User-agent: *\nDisallow: /\n');

console.log('Vista previa cerrada a buscadores (X-Robots-Tag + robots.txt).');
