/** Pages Function. Secrets are configured in Cloudflare, never in the CMS. */
export interface ContactEnv {
  ALLOWED_ORIGIN: string;
  TURNSTILE_SECRET_KEY: string;
  RESEND_API_KEY: string;
  CONTACT_TO: string;
  CONTACT_FROM: string;
}
const headers = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
};
const reply = (status: number, message: string, ok = false) =>
  new Response(JSON.stringify({ ok, message }), { status, headers });
const interests: Record<string, string> = {
  consultoria: 'Consultoría fotovoltaica',
  paneles: 'Paneles semiflexibles',
  otro: 'Otra consulta',
};
const clean = (value: unknown, max: number) =>
  typeof value === 'string' && value.trim().length <= max ? value.trim() : '';

export async function handleContact(
  request: Request,
  env: ContactEnv,
  outbound: typeof fetch = fetch,
): Promise<Response> {
  if (request.method !== 'POST')
    return new Response(JSON.stringify({ ok: false, message: 'Método no permitido.' }), {
      status: 405,
      headers: { ...headers, Allow: 'POST' },
    });
  if (!env.ALLOWED_ORIGIN || request.headers.get('Origin') !== env.ALLOWED_ORIGIN)
    return reply(403, 'Origen no permitido.');
  if (!request.headers.get('Content-Type')?.startsWith('application/json'))
    return reply(415, 'Formato de solicitud no válido.');
  const maxBytes = 20000;
  if (Number(request.headers.get('Content-Length') || 0) > maxBytes)
    return reply(413, 'La solicitud es demasiado extensa.');
  let body: Record<string, unknown>;
  try {
    // Enforce the limit while reading, even without a Content-Length header.
    const reader = request.body?.getReader();
    if (!reader) return reply(400, 'Completa los datos de la solicitud.');
    let size = 0;
    const chunks: Uint8Array[] = [];
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) {
        await reader.cancel();
        return reply(413, 'La solicitud es demasiado extensa.');
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.length;
    }
    const parsed: unknown = JSON.parse(new TextDecoder().decode(bytes));
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed))
      return reply(400, 'Completa los datos de la solicitud.');
    body = parsed as Record<string, unknown>;
  } catch {
    return reply(400, 'No pudimos leer los datos. Revisa el formulario.');
  }
  const name = clean(body.name, 100),
    email = clean(body.email, 254),
    phone = clean(body.phone, 40),
    company = clean(body.company, 120),
    location = clean(body.location, 160),
    interest = clean(body.interest, 20),
    message = clean(body.message, 4000),
    token = clean(body.token, 2048);
  if (body.website) return reply(400, 'No pudimos validar la solicitud.');
  if (
    !name ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    /[\r\n]/.test(email) ||
    !location ||
    !Object.hasOwn(interests, interest) ||
    message.length < 10 ||
    body.consent !== true ||
    !token
  )
    return reply(400, 'Revisa los campos obligatorios y completa la verificación.');
  if (!env.TURNSTILE_SECRET_KEY || !env.RESEND_API_KEY || !env.CONTACT_TO || !env.CONTACT_FROM)
    return reply(503, 'El formulario no está disponible. Escríbenos por correo o WhatsApp.');
  try {
    const verification = await outbound(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          secret: env.TURNSTILE_SECRET_KEY,
          response: token,
          remoteip: request.headers.get('CF-Connecting-IP') || undefined,
        }),
        signal: AbortSignal.timeout(8000),
      },
    );
    if (!verification.ok)
      return reply(503, 'No pudimos verificar la solicitud. Reintenta o utiliza WhatsApp.');
    const result = (await verification.json()) as {
      success?: boolean;
      hostname?: string;
      action?: string;
    };
    if (
      result.success !== true ||
      result.hostname !== new URL(env.ALLOWED_ORIGIN).hostname ||
      result.action !== 'contact'
    )
      return reply(400, 'La verificación venció o no es válida. Complétala de nuevo.');
    const sent = await outbound('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: env.CONTACT_FROM,
        to: [env.CONTACT_TO],
        reply_to: email,
        subject: `Solicitud web · ${interests[interest]}`,
        text: `Interés: ${interests[interest]}\nNombre: ${name}\nCorreo: ${email}\nTeléfono: ${phone || 'No indicado'}\nEmpresa: ${company || 'No indicada'}\nUbicación: ${location}\n\n${message}\n\nAutorizó el tratamiento para atender la solicitud: sí.\nFecha: ${new Date().toISOString()}`,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!sent.ok) {
      console.error('contact_delivery_failed', sent.status);
      return reply(
        502,
        'No pudimos enviar la solicitud. Conservamos tus datos; reintenta o utiliza WhatsApp.',
      );
    }
    const receipt = (await sent.json()) as { id?: string };
    if (!receipt.id)
      return reply(502, 'No pudimos confirmar el envío. Puedes escribirnos por WhatsApp.');
    return reply(200, 'Solicitud enviada.', true);
  } catch {
    console.error('contact_provider_unavailable');
    return reply(503, 'No pudimos confirmar el envío. Reintenta o escríbenos por WhatsApp.');
  }
}
export const onRequest = ({ request, env }: { request: Request; env: ContactEnv }) =>
  handleContact(request, env);
