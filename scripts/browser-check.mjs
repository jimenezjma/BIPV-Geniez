import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
const root = 'http://127.0.0.1:4321';
const browser = await chromium.launch({ channel: 'msedge', headless: true });
await mkdir('.impeccable/review', { recursive: true });
const errors = [];
const routes = [
  '/',
  '/consultoria-fotovoltaica/',
  '/paneles-solares-semiflexibles/',
  '/experiencia/',
  '/geniez/',
  '/articulos/',
  '/articulos/bipv-y-bapv/',
  '/contacto/?interes=paneles',
  '/privacidad/',
];
try {
  for (const [name, width, height] of [
    ['desktop', 1440, 1000],
    ['mobile', 390, 844],
  ]) {
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' });
    page.on('pageerror', (e) => errors.push(e.message));
    for (const route of routes) {
      const response = await page.goto(root + route, { waitUntil: 'networkidle' });
      assert.equal(response.status(), 200, route);
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.locator('main h1').count(), 1, route);
      assert(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        `${name} overflow: ${route}`,
      );
      if (route === '/')
        await page.screenshot({ path: `.impeccable/review/${name}.png`, fullPage: true });
      if (route.startsWith('/contacto/')) {
        assert.equal(await page.locator('#interest').inputValue(), 'paneles');
        assert(
          (await page.locator('#contact-whatsapp').getAttribute('href')).includes('semiflexibles'),
        );
        await page.screenshot({ path: `.impeccable/review/contact-${name}.png`, fullPage: true });
        await page.locator('[name=name]').fill('Prueba local');
        await page.locator('[name=email]').fill('test@example.com');
        await page.locator('[name=location]').fill('Colombia, Bogotá');
        await page.locator('[name=message]').fill('Prueba local sin envío externo.');
        await page.locator('[name=consent]').check();
        await page.getByRole('button', { name: 'Enviar solicitud' }).click();
        assert((await page.locator('#form-status').innerText()).includes('aún no está disponible'));
        assert.equal(await page.locator('[name=name]').inputValue(), 'Prueba local');
      }
    }
    if (name === 'mobile') {
      await page.goto(root);
      await page.getByRole('button', { name: 'Menú' }).click();
      assert.equal(
        await page.getByRole('button', { name: 'Menú' }).getAttribute('aria-expanded'),
        'true',
      );
      await page.keyboard.press('Escape');
      assert.equal(
        await page.getByRole('button', { name: 'Menú' }).getAttribute('aria-expanded'),
        'false',
      );
    }
    await page.close();
  }
  // Branded sharing image, rendered as browser-native text and the supplied logo.
  const social = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await social.goto(root);
  await social.setContent(
    `<html lang="es"><head><style>body{margin:0;background:#f6f5ef;color:#174d3c;font-family:Georgia,serif;padding:60px;box-sizing:border-box;width:1200px;height:630px;border-bottom:24px solid #174d3c}img{width:220px;height:auto}h1{font-size:90px;line-height:1.05;font-weight:400;margin:48px 0 25px}p{font-family:Arial,sans-serif;font-size:26px;color:#526359}span{position:absolute;right:65px;top:80px;font:20px Arial;color:#526359}</style></head><body><img src="${root}/logo.png" alt="Geniez"/><span>geniez.co</span><h1>Edificios<br/><i>que generan.</i></h1><p>Consultoría fotovoltaica · Paneles semiflexibles</p></body></html>`,
  );
  await social.locator('img').evaluate((img) => img.decode());
  await social.screenshot({ path: 'public/social.png' });
  assert.deepEqual(errors, []);
  await writeFile(
    '.impeccable/review/browser-results.json',
    JSON.stringify(
      {
        routes: routes.length,
        viewports: 2,
        errors,
        checks: [
          'No overflow',
          'One H1',
          'All routes HTTP 200',
          'Interest preselection',
          'Contextual WhatsApp',
          'Unconfigured form preserves values',
          'Mobile menu and Escape',
        ],
      },
      null,
      2,
    ),
  );
  console.log(
    'Browser checks passed: 18 route/viewport combinations, menu, contact and branded social image.',
  );
} finally {
  await browser.close();
}
