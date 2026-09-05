import { readdir, readFile, access } from 'node:fs/promises';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import YAML from 'yaml';
const walk = async (dir) =>
  (
    await Promise.all(
      (await readdir(dir, { withFileTypes: true })).map((x) =>
        x.isDirectory() ? walk(join(dir, x.name)) : join(dir, x.name),
      ),
    )
  ).flat();
const files = await walk('dist');
const htmlFiles = files.filter((x) => x.endsWith('.html'));
await access('dist/social.png');
let links = 0;
for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, `${file}: one H1`);
  assert.match(html, /<html lang="es"/, file);
  assert.match(html, /<link rel="canonical"/, file);
  assert.match(html, /<meta name="description"/, file);
  assert(!html.includes('plantilla-no-publicada'), `${file}: draft leaked`);
  assert(!html.includes('undefined'), `${file}: undefined content`);
  for (const match of html.matchAll(/(?:href|src)="(\/[^"#?]*)(?:[?#][^"]*)?"/g)) {
    const path = decodeURIComponent(match[1]);
    if (path.startsWith('/api/')) continue;
    await access(join('dist', path.endsWith('/') ? path + 'index.html' : path)).catch(() => {
      throw new Error(`${file}: missing ${path}`);
    });
    links++;
  }
}
const cms = YAML.parse(await readFile('.pages.yml', 'utf8'));
assert.deepEqual(
  cms.content.map((x) => x.name),
  ['articles', 'projects', 'offers', 'site'],
);
const sitemap = await readFile('dist/sitemap-0.xml', 'utf8');
assert(!sitemap.includes('plantilla-no-publicada'));
assert(!files.some((x) => x.includes('plantilla-no-publicada')));
assert(
  !(await readFile('dist/paneles-solares-semiflexibles/index.html', 'utf8')).includes(
    'Modelos y documentación.',
  ),
);
console.log(
  `Verified ${htmlFiles.length} pages, ${links} internal references, CMS configuration, hidden drafts and absent optional product data.`,
);
