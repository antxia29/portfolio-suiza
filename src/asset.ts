// Las rutas de `public/` se resuelven contra la base del build, para que la
// misma web funcione en la raíz (Vercel) y en un subdirectorio (GitHub Pages).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const asset = (path: string) => `${base}${path}`;
