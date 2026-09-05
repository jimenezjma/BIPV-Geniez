export {};
type Turnstile = {
  render: (element: string, options: Record<string, unknown>) => string;
  reset: (id?: string) => void;
};
declare global {
  interface Window {
    turnstile?: Turnstile;
    geniezTurnstileReady?: () => void;
  }
}
const form = document.querySelector<HTMLFormElement>('#contact-form');
if (form) {
  const interest = form.querySelector<HTMLSelectElement>('#interest')!;
  const whatsapp = document.querySelector<HTMLAnchorElement>('#contact-whatsapp')!;
  const status = form.querySelector<HTMLElement>('#form-status')!;
  const button = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
  const options: Record<string, string> = {
    consultoria: 'consultoría fotovoltaica',
    paneles: 'paneles solares semiflexibles',
    otro: 'mi proyecto',
  };
  const requested = new URLSearchParams(location.search).get('interes');
  if (requested && Object.hasOwn(options, requested)) interest.value = requested;
  function updateWhatsApp() {
    whatsapp.href = `https://wa.me/${form!.dataset.phone}?text=${encodeURIComponent(`Hola, Geniez. Quisiera información sobre ${options[interest.value] || 'mi proyecto'}.`)}`;
  }
  updateWhatsApp();
  interest.addEventListener('change', updateWhatsApp);
  let token = '';
  let widget: string | undefined;
  const setStatus = (message: string, state: string) => {
    status.textContent = message;
    status.dataset.state = state;
  };
  const key = form.dataset.sitekey;
  if (key) {
    window.geniezTurnstileReady = () => {
      widget = window.turnstile?.render('#turnstile-widget', {
        sitekey: key,
        action: 'contact',
        theme: 'light',
        callback: (value: string) => {
          token = value;
        },
        'expired-callback': () => {
          token = '';
        },
        'error-callback': () => {
          token = '';
          setStatus(
            'No pudimos completar la verificación. Reintenta o escríbenos por WhatsApp.',
            'error',
          );
        },
      });
    };
    const script = document.createElement('script');
    script.src =
      'https://challenges.cloudflare.com/turnstile/v0/api.js?onload=geniezTurnstileReady&render=explicit';
    script.async = true;
    script.onerror = () =>
      setStatus(
        'No se pudo cargar la verificación. Puedes contactarnos por correo o WhatsApp.',
        'error',
      );
    document.head.appendChild(script);
  }
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    if (!key) {
      setStatus(
        'El formulario aún no está disponible. Escríbenos por correo o WhatsApp; tus datos permanecen aquí.',
        'error',
      );
      status.focus();
      return;
    }
    if (!token) {
      setStatus('Completa la verificación antes de enviar la solicitud.', 'error');
      status.focus();
      return;
    }
    const data = new FormData(form);
    button.disabled = true;
    button.textContent = 'Enviando…';
    form.setAttribute('aria-busy', 'true');
    setStatus('Enviando tu solicitud…', 'pending');
    try {
      const response = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...Object.fromEntries(data),
          consent: data.get('consent') === 'on',
          token,
        }),
        signal: AbortSignal.timeout(25000),
      });
      const result = (await response.json()) as { ok?: boolean; message?: string };
      if (!response.ok || result.ok !== true)
        throw new Error(
          result.message || 'No pudimos enviar tu solicitud. Reintenta o escríbenos por WhatsApp.',
        );
      setStatus(
        'Tu solicitud fue enviada. Gracias por compartir tu proyecto con Geniez.',
        'success',
      );
      form.reset();
      updateWhatsApp();
    } catch (error) {
      setStatus(
        error instanceof Error && error.name === 'Error'
          ? error.message
          : 'No pudimos confirmar el envío. Conservamos tus datos; puedes reintentar o escribirnos por WhatsApp.',
        'error',
      );
    } finally {
      token = '';
      window.turnstile?.reset(widget);
      button.disabled = false;
      button.textContent = 'Enviar solicitud';
      form.removeAttribute('aria-busy');
      status.focus();
    }
  });
}
