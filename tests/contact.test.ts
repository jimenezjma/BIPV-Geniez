import { describe, it, expect, vi } from 'vitest';
import { handleContact, type ContactEnv } from '../functions/api/contacto';
const env: ContactEnv = {
  ALLOWED_ORIGIN: 'https://geniez.co',
  TURNSTILE_SECRET_KEY: 'test-secret',
  RESEND_API_KEY: 'test-key',
  CONTACT_TO: 'team@example.com',
  CONTACT_FROM: 'Geniez <web@example.com>',
};
const body = {
  name: 'Ana Arquitecta',
  email: 'ana@example.com',
  location: 'Colombia, Bogotá',
  interest: 'consultoria',
  message: 'Quiero estudiar la cubierta de un proyecto.',
  consent: true,
  token: 'test-token',
  phone: '',
  company: '',
};
const req = (data: unknown = body, origin = env.ALLOWED_ORIGIN) =>
  new Request('https://geniez.co/api/contacto', {
    method: 'POST',
    headers: { Origin: origin, 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
const verified = () => Response.json({ success: true, hostname: 'geniez.co', action: 'contact' });
describe('contact endpoint', () => {
  it('sends only after verification and provider acceptance', async () => {
    const api = vi
      .fn()
      .mockResolvedValueOnce(verified())
      .mockResolvedValueOnce(Response.json({ id: 'mail-id' }));
    const response = await handleContact(req(), env, api);
    expect(response.status).toBe(200);
    expect((await response.json()).ok).toBe(true);
    const mail = JSON.parse(api.mock.calls[1][1].body);
    expect(mail.to).toEqual([env.CONTACT_TO]);
    expect(mail.reply_to).toBe(body.email);
    expect(mail.text).toContain(body.message);
  });
  it.each([
    { ...body, consent: false },
    { ...body, email: 'invalid' },
    { ...body, interest: 'toString' },
    { ...body, message: 'short' },
    { ...body, token: '' },
    null,
    [],
  ])('rejects invalid data %j', async (data) => {
    const api = vi.fn();
    expect((await handleContact(req(data), env, api)).status).toBe(400);
    expect(api).not.toHaveBeenCalled();
  });
  it('rejects another origin', async () => {
    expect((await handleContact(req(body, 'https://other.example'), env, vi.fn())).status).toBe(
      403,
    );
  });
  it('does not hide missing configuration', async () => {
    expect((await handleContact(req(), { ...env, RESEND_API_KEY: '' }, vi.fn())).status).toBe(503);
  });
  it.each([
    { success: false },
    { success: true, hostname: 'wrong.example', action: 'contact' },
    { success: true, hostname: 'geniez.co', action: 'other' },
  ])('rejects invalid verification %j', async (result) => {
    const api = vi.fn().mockResolvedValueOnce(Response.json(result));
    expect((await handleContact(req(), env, api)).status).toBe(400);
    expect(api).toHaveBeenCalledTimes(1);
  });
  it('does not return success if sending fails', async () => {
    const api = vi
      .fn()
      .mockResolvedValueOnce(verified())
      .mockResolvedValueOnce(new Response('', { status: 500 }));
    const response = await handleContact(req(), env, api);
    expect(response.status).toBe(502);
    expect((await response.json()).ok).toBe(false);
  });
  it('requires a delivery receipt', async () => {
    const api = vi.fn().mockResolvedValueOnce(verified()).mockResolvedValueOnce(Response.json({}));
    expect((await handleContact(req(), env, api)).status).toBe(502);
  });
  it('handles upstream timeout without leaking details', async () => {
    const api = vi.fn().mockRejectedValue(new Error('secret-detail'));
    const response = await handleContact(req(), env, api);
    expect(response.status).toBe(503);
    expect(await response.text()).not.toContain('secret-detail');
  });
  it('bounds the body even without content-length', async () => {
    expect(
      (await handleContact(req({ ...body, message: 'x'.repeat(21000) }), env, vi.fn())).status,
    ).toBe(413);
  });
  it('rejects malformed JSON and wrong methods', async () => {
    expect((await handleContact(new Request('https://geniez.co/api/contacto'), env)).status).toBe(
      405,
    );
    const r = new Request('https://geniez.co/api/contacto', {
      method: 'POST',
      headers: { Origin: env.ALLOWED_ORIGIN, 'Content-Type': 'application/json' },
      body: '{',
    });
    expect((await handleContact(r, env)).status).toBe(400);
  });
});
