/**
 * Cifra el material privado de /intern/ y deja un único archivo opaco.
 *
 *   privado/empfehlungsschreiben.pdf      carta firmada
 *   privado/informal/*.webp               fotos optimizadas
 *   privado/informal.json                 orden y pies de foto
 *   privado/videos.json                   IDs de YouTube
 *   privado/.intern-pass                  contraseña (NO se sube nunca)
 *
 *   ->  public/intern-xytva/vault.bin     AES-256-GCM, sin la contraseña no se
 *                                         puede sacar absolutamente nada
 *
 * La contraseña no aparece en el código ni en el repositorio: solo se usa aquí
 * para cifrar y en el navegador para descifrar.
 */
import { createCipheriv, createHash, pbkdf2Sync, randomBytes } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const priv = join(root, 'privado');
const outDir = join(root, 'public', 'intern-xytva');
const outFile = join(outDir, 'vault.bin');

const ITERATIONS = 310_000;

// --- contraseña ---------------------------------------------------------
const passFile = join(priv, '.intern-pass');
if (!existsSync(passFile)) {
  console.warn('[vault] falta privado/.intern-pass, se mantiene el vault anterior');
  process.exit(0);
}
const password = readFileSync(passFile, 'utf8').split(/\r?\n/)[0].trim();
if (password.length < 8) {
  console.warn('[vault] la contraseña es demasiado corta (mínimo 8), no se genera');
  process.exit(0);
}

// --- recopilar archivos -------------------------------------------------
const parts = [];
let offset = 0;

const addFile = (absPath, mime) => {
  const buf = readFileSync(absPath);
  const entry = { mime, offset, length: buf.length };
  parts.push(buf);
  offset += buf.length;
  return entry;
};

const photos = [];
const manifestPath = join(priv, 'informal.json');
if (existsSync(manifestPath)) {
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  for (const p of manifest.photos ?? []) {
    const abs = join(priv, 'informal', p.file);
    if (!existsSync(abs)) continue;
    const entry = addFile(abs, p.mime ?? 'image/webp');
    photos.push({ ...entry, caption: p.caption ?? '' });
  }
}

const documents = [];
const letterPath = join(priv, 'empfehlungsschreiben.pdf');
const letterFileName = 'Empfehlungsschreiben-Pablo-Antxia-Seaquenz.pdf';
if (existsSync(letterPath)) {
  const entry = addFile(letterPath, 'application/pdf');
  documents.push({ ...entry, name: letterFileName });
}

let videos = [];
const videosPath = join(priv, 'videos.json');
if (existsSync(videosPath)) {
  videos = JSON.parse(readFileSync(videosPath, 'utf8')).videos ?? [];
}

if (parts.length === 0) {
  console.warn('[vault] no hay material privado que cifrar');
  process.exit(0);
}

// --- contenedor: [metaLen][meta JSON][bytes...] -------------------------
const meta = JSON.stringify({ photos, documents, videos });
const metaBuf = Buffer.from(meta, 'utf8');
const metaLen = Buffer.alloc(4);
metaLen.writeUInt32BE(metaBuf.length, 0);
const container = Buffer.concat([metaLen, metaBuf, ...parts]);

// --- si nada ha cambiado, no se toca el archivo -------------------------
// El cifrado usa sal e IV nuevos en cada pasada, así que sin esta comprobación
// el vault.bin cambiaría en cada build y ensuciaría todos los commits.
const digest = createHash('sha256').update(password).update(container).digest('hex');
const digestFile = join(priv, '.vault-digest');
if (
  existsSync(outFile) &&
  existsSync(digestFile) &&
  readFileSync(digestFile, 'utf8').trim() === digest
) {
  console.log('[vault] sin cambios, se mantiene el vault anterior');
  process.exit(0);
}

// --- cifrado ------------------------------------------------------------
const salt = randomBytes(16);
const iv = randomBytes(12);
const key = pbkdf2Sync(password, salt, ITERATIONS, 32, 'sha256');
const cipher = createCipheriv('aes-256-gcm', key, iv);
const ciphertext = Buffer.concat([cipher.update(container), cipher.final()]);
const tag = cipher.getAuthTag();

// cabecera: "PV1\n" + iter(4) + [saltLen, ivLen, tagLen, 0] + salt + iv + tag
const header = Buffer.alloc(12);
header.write('PV1\n', 0, 'latin1');
header.writeUInt32BE(ITERATIONS, 4);
header[8] = salt.length;
header[9] = iv.length;
header[10] = tag.length;
header[11] = 0;

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, Buffer.concat([header, salt, iv, tag, ciphertext]));
writeFileSync(digestFile, digest);

console.log(
  `[vault] ${photos.length} fotos, ${documents.length} documento(s), ${videos.length} vídeo(s) ` +
    `-> public/intern-xytva/vault.bin (${Math.round(ciphertext.length / 1024)} KB)`
);
