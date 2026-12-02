import { useEffect } from 'react';

export function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!('IntersectionObserver' in window) || els.length === 0) return;

    // Solo ocultamos cuando el JS está vivo; si algo falla, el contenido sigue visible.
    document.documentElement.classList.add('reveal-on');

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => io.observe(el));

    // Red de seguridad: a los 2,5 s se revela todo lo que quede.
    const fallback = window.setTimeout(() => {
      els.forEach((el) => el.classList.add('is-in'));
    }, 2500);

    return () => {
      io.disconnect();
      window.clearTimeout(fallback);
      document.documentElement.classList.remove('reveal-on');
    };
  }, []);
}
