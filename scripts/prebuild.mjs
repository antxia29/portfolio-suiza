/**
 * Tareas previas al build. Ninguna puede tumbar la compilación:
 * si algo falla, se queda el archivo que ya estaba generado.
 */
import { spawnSync } from 'node:child_process';

const run = (label, cmd, args) => {
  try {
    const r = spawnSync(cmd, args, { stdio: 'inherit', shell: false });
    if (r.error || r.status !== 0) {
      console.warn(`[prebuild] ${label}: se omite (no disponible)`);
      return false;
    }
    return true;
  } catch {
    console.warn(`[prebuild] ${label}: se omite (no disponible)`);
    return false;
  }
};

// 1. PDF en alemán y en inglés, desde src/content.ts
run('pdf de', process.execPath, ['scripts/build-pdf.mjs', 'de']);
run('pdf en', process.execPath, ['scripts/build-pdf.mjs', 'en']);

// 2. Fotos informales (necesita Python + Pillow; en CI se omite)
for (const py of ['python', 'python3']) {
  if (run('fotos', py, ['scripts/build-informal.py'])) break;
}

// 3. Cifrado del material privado de /intern (necesita privado/.intern-pass)
run('vault', process.execPath, ['scripts/build-vault.mjs']);
