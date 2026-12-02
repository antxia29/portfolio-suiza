// Las rutas de `public/` se resuelven contra la base del build, para que
// funcionen igual en la raíz que en un subdirectorio (GitHub Pages).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const asset = (path: string) => `${base}${path}`;
