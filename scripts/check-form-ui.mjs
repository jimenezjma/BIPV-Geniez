import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const root = 'http://127.0.0.1:4321';
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.route('**/contacto/**', async (route) => {
    if (route.request().resourceType() !== 'document') return route.continue();
    const response = await route.fetch();
    const html = (await response.text()).replace(
      /data-sitekey(?:="")?(?=[\s>])/,
      'data-sitekey="local-ui-test"',
    );
    await route.fulfill({ response, body: html });
  });
  await page.route('https://challenges.cloudflare.com/**', (route) =>
    route.fulfill({
      contentType: 'application/javascript',
      body: `window.turnstile={render:(selector,options)=>{window.testToken=()=>options.callback('test-token');window.testToken();return 'test-widget'},reset:()=>window.testToken()};window.geniezTurnstileReady();`,
    }),
  );
  let payload;
  let succeed = false;
  await page.route('**/api/contacto', async (route) => {
    payload = route.request().postDataJSON();
    await route.fulfill({
      status: succeed ? 200 : 502,
      contentType: 'application/json',
      body: JSON.stringify(
        succeed
          ? { ok: true, message: 'Enviado' }
          : { ok: false, message: 'No pudimos enviar la solicitud. Reintenta o utiliza WhatsApp.' },
      ),
    });
  });
  await page.goto(root + '/contacto/?interes=consultoria', { waitUntil: 'networkidle' });
  await page.locator('[name=name]').fill('Ana');
  await page.locator('[name=email]').fill('ana@example.com');
  await page.locator('[name=location]').fill('Colombia, Bogotá');
  await page.locator('[name=message]').fill('Necesito revisar una cubierta.');
  await page.locator('[name=consent]').check();
  await page.getByRole('button', { name: 'Enviar solicitud' }).click();
  await page.locator('#form-status[data-state=error]').waitFor();
  assert.equal(await page.locator('[name=name]').inputValue(), 'Ana');
  assert.equal(payload.interest, 'consultoria');
  assert.equal(payload.consent, true);
  succeed = true;
  await page.getByRole('button', { name: 'Enviar solicitud' }).click();
  await page.locator('#form-status[data-state=success]').waitFor();
  assert.equal(await page.locator('[name=name]').inputValue(), '');
  assert.equal(await page.getByRole('button', { name: 'Enviar solicitud' }).isEnabled(), true);
  assert.equal(await page.locator('form').getAttribute('aria-busy'), null);
  console.log(
    'Form UI passed: mocked verification, failing delivery retains data, retry succeeds, state and button recover. No external messages sent.',
  );
} finally {
  await browser.close();
}
