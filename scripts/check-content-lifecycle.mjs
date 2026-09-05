import { writeFile, readFile, unlink, access } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';
const source = 'src/content/articles/editorial-lifecycle-check.md';
const output = 'dist/articulos/editorial-lifecycle-check/index.html';
const build = () => {
  const result = spawnSync(process.execPath, ['node_modules/astro/bin/astro.mjs', 'build'], {
    encoding: 'utf8',
  });
  if (result.status !== 0) throw new Error(result.stdout + result.stderr);
};
const content = (title, status) =>
  `---\ntitle: ${title}\nslug: editorial-lifecycle-check\ndescription: Prueba temporal del flujo de publicación\nauthor: Prueba local\ndate: 2026-09-04\ncategory: Prueba\nstatus: ${status}\n---\nContenido temporal de prueba.\n`;
try {
  await writeFile(source, content('Caso editorial inicial', 'published'));
  build();
  assert((await readFile(output, 'utf8')).includes('Caso editorial inicial'));
  await writeFile(source, content('Caso editorial actualizado', 'published'));
  build();
  assert((await readFile(output, 'utf8')).includes('Caso editorial actualizado'));
  await writeFile(source, content('Caso editorial actualizado', 'draft'));
  build();
  await assert.rejects(access(output));
  assert(
    !(await readFile('dist/articulos/index.html', 'utf8')).includes('editorial-lifecycle-check'),
  );
  assert(!(await readFile('dist/sitemap-0.xml', 'utf8')).includes('editorial-lifecycle-check'));
  console.log(
    'Content lifecycle passed: create, edit, publish, unpublish; no draft routes/list/sitemap. Local files simulate CMS writes; hosted CMS authorization not tested.',
  );
} finally {
  await unlink(source).catch(() => {});
  build();
}
