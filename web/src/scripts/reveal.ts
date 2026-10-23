// Revela cada elemento una sola vez al entrar en pantalla. Nunca deja contenido oculto.
const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');

if (targets.length) {
  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
    );
    targets.forEach((el) => io.observe(el));
    // red de seguridad: si algo visible sigue oculto tras la carga, se muestra
    window.addEventListener('load', () =>
      setTimeout(() => {
        targets.forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.top < innerHeight && r.bottom > 0) el.classList.add('is-in');
        });
      }, 2500),
    );
  }
}
