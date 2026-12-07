/**
 * Genera el resumen del portfolio en PDF a partir de `src/content.ts`.
 *
 *   npm run pdf          -> alemán (por defecto)
 *   npm run pdf -- en    -> inglés
 *
 * No hay contenido escrito a mano aquí: todo sale de content.ts, así que
 * cualquier cambio en la web se refleja en el PDF al volver a ejecutarlo.
 * (También se ejecuta solo antes de `npm run build`, si hay un navegador.)
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync, unlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const lang = process.argv[2] === 'en' ? 'en' : 'de';

/* ---------- 1. Cargar content.ts ---------- */
const bundlePath = join(tmpdir(), `portfolio-content-${Date.now()}.mjs`);
await build({
  entryPoints: [join(root, 'src/content.ts')],
  outfile: bundlePath,
  bundle: true,
  format: 'esm',
  platform: 'node',
  logLevel: 'silent',
});
const { content } = await import(pathToFileURL(bundlePath).href);
unlinkSync(bundlePath);

const t = content[lang];

/* ---------- 2. Navegador headless ---------- */
const browsers = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
];
const browser = browsers.find((p) => existsSync(p));
if (!browser) {
  console.warn('[pdf] No encuentro Chrome ni Edge. Se mantiene el PDF anterior.');
  process.exit(0);
}

/* ---------- 3. HTML ---------- */
const asset = (p) => pathToFileURL(join(root, 'public', p)).href;
const font = (name) => pathToFileURL(join(root, 'public/fonts', name)).href;

const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const expHtml = t.experience.items
  .map(
    (it) => `
    <div class="item">
      <div class="item-head">
        <h3>${esc(it.role)}</h3>
        <span class="period">${esc(it.period)}</span>
      </div>
      <div class="org">${esc(it.org)}</div>
      ${it.note ? `<p class="note">${esc(it.note)}</p>` : ''}
      <ul>${it.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
    </div>`
  )
  .join('');

const eduHtml = t.education.items
  .map(
    (it) => `
    <div class="edu">
      <img class="edu-logo" src="${asset(it.logo.replace('/img/', 'img/'))}" alt="" />
      <div>
        <h3>${esc(it.school)}</h3>
        <div class="org">${esc(it.degree)}</div>
        <div class="period">${esc(it.period)}${it.note ? ` · ${esc(it.note)}` : ''}</div>
      </div>
    </div>`
  )
  .join('');

const skillsHtml = t.skills.groups
  .map(
    (g) => `
    <div class="skill-group">
      <h4>${esc(g.label)}</h4>
      <ul class="skills">
        ${g.items
          .map((i) => {
            const [name, level] = i.split(' – ');
            return `<li><span>${esc(name)}</span><span class="lvl">${esc(level ?? '')}</span></li>`;
          })
          .join('')}
      </ul>
    </div>`
  )
  .join('');

const aboutHtml = t.about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('');

/* La foto de la placa pertenece al UAV que construyó en Seaquenz, así que el
   pie sale del propio puesto de prácticas y no de una sección aparte. */
const uav = t.experience.items.find((it) => it.images?.length) ?? t.experience.items[0];

const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<style>
  @font-face { font-family:'Space Grotesk'; src:url('${font('space-grotesk-400.woff2')}') format('woff2'); font-weight:400; }
  @font-face { font-family:'Space Grotesk'; src:url('${font('space-grotesk-500.woff2')}') format('woff2'); font-weight:500; }
  @font-face { font-family:'Space Grotesk'; src:url('${font('space-grotesk-600.woff2')}') format('woff2'); font-weight:600; }
  @font-face { font-family:'Inter'; src:url('${font('inter-400.woff2')}') format('woff2'); font-weight:400; }
  @font-face { font-family:'Inter'; src:url('${font('inter-500.woff2')}') format('woff2'); font-weight:500; }

  @page { size:A4; margin:13mm 14mm; }
  * { box-sizing:border-box; margin:0; padding:0; }
  a { color:inherit; text-decoration:none; }
  html, body { background:#f2efe9; }
  body {
    width:210mm; min-height:297mm; padding:13mm 14mm;
    font-family:'Inter',sans-serif; font-size:8.7pt; line-height:1.38; color:#0d0d0d;
    -webkit-font-smoothing:antialiased;
  }

  header { border-bottom:1.4pt solid #0d0d0d; padding-bottom:5mm; margin-bottom:5.5mm; }
  h1 { font-family:'Space Grotesk'; font-size:30pt; font-weight:600; letter-spacing:-.045em; line-height:.95; margin:2.5mm 0 1.5mm; }
  .role { font-family:'Space Grotesk'; font-size:10pt; font-weight:500; margin-bottom:3mm; }
  .contact { font-size:7.6pt; color:#5f5f5a; }
  .contact b { color:#0d0d0d; font-weight:500; }

  .cols { display:grid; grid-template-columns: 1fr 55mm; gap:7mm; }

  h2 {
    font-family:'Space Grotesk'; font-size:6.6pt; font-weight:600; letter-spacing:.16em;
    text-transform:uppercase; color:#1d3bff; margin-bottom:2.5mm;
    padding-bottom:1.2mm; border-bottom:.5pt solid #d6d1c6;
  }
  section { margin-bottom:5mm; }
  section:last-child { margin-bottom:0; }

  p { color:#3a3a37; margin-bottom:2mm; }
  .item { margin-bottom:3.4mm; }
  .item:last-child { margin-bottom:0; }
  .item-head { display:flex; justify-content:space-between; align-items:baseline; gap:4mm; }
  h3 { font-family:'Space Grotesk'; font-size:9pt; font-weight:600; letter-spacing:-.01em; }
  .org { font-size:7.8pt; color:#5f5f5a; margin-top:.6mm; }
  .note { font-size:7.8pt; color:#3a3a37; margin:1.4mm 0 .6mm; max-width:82mm; }
  .period { font-size:7.2pt; color:#5f5f5a; white-space:nowrap; }
  ul { list-style:none; margin-top:1.6mm; }
  ul li { position:relative; padding-left:3.6mm; margin-bottom:.9mm; color:#3a3a37; }
  ul li::before { content:''; position:absolute; left:0; top:1.7mm; width:1.8mm; height:.5pt; background:#1d3bff; }

  .edu { display:flex; gap:4mm; align-items:center; margin-bottom:4mm; }
  .edu:last-child { margin-bottom:0; }
  .edu-logo { width:16mm; height:auto; object-fit:contain; flex:none; }

  .photo { border:.5pt solid #d6d1c6; padding:2mm; background:#fff; margin-bottom:2mm; }
  .photo img { width:100%; display:block; }
  .caption { font-family:'Space Grotesk'; font-size:6.4pt; letter-spacing:.1em; text-transform:uppercase; color:#5f5f5a; }

  .skill-group { margin-bottom:4mm; }
  .skill-group:last-child { margin-bottom:0; }
  h4 { font-family:'Space Grotesk'; font-size:6.4pt; font-weight:600; letter-spacing:.14em; text-transform:uppercase; color:#5f5f5a; margin-bottom:1.4mm; }
  .skills li { display:flex; justify-content:space-between; gap:3mm; border-top:.4pt solid #ddd8cd; padding:1.1mm 0; padding-left:0; margin:0; }
  .skills li::before { display:none; }
  .skills li:last-child { border-bottom:.4pt solid #ddd8cd; }
  .lvl { color:#5f5f5a; font-size:7.4pt; white-space:nowrap; }

  footer {
    position:absolute; left:14mm; right:14mm; bottom:9mm;
    display:flex; justify-content:space-between;
    font-family:'Space Grotesk'; font-size:6.4pt; letter-spacing:.08em; color:#8a8a83;
    border-top:.5pt solid #d6d1c6; padding-top:2.5mm;
  }
</style>
</head>
<body>
  <header>
    <h1>Pablo Antxia</h1>
    <div class="role">${esc(t.hero.role)}</div>
    <div class="contact">
      <b><a href="mailto:${esc(t.contact.email)}">${esc(t.contact.email)}</a></b> &nbsp;·&nbsp; ${esc(t.contact.phone)} &nbsp;·&nbsp; ${esc(t.contact.location)}
    </div>
  </header>

  <div class="cols">
    <div>
      <section>
        <h2>${esc(t.about.kicker)}</h2>
        ${aboutHtml}
      </section>
      <section>
        <h2>${esc(t.experience.kicker)}</h2>
        ${expHtml}
      </section>
      <section>
        <h2>${esc(t.education.kicker)}</h2>
        ${eduHtml}
      </section>
    </div>

    <aside>
      <div class="photo">
        <img src="${asset('img/pcb-3d.webp')}" alt="" />
      </div>
      <div class="caption" style="margin-bottom:7mm">${esc(uav.role)} · ${esc(uav.org)}</div>

      <section>
        <h2>${esc(t.skills.kicker)}</h2>
        ${skillsHtml}
      </section>
    </aside>
  </div>

  <footer>
    <span><a href="https://antxia29.github.io/portfolio-suiza/">antxia29.github.io/portfolio-suiza</a></span>
    <span>${esc(t.contact.location)} · 2026</span>
  </footer>
</body>
</html>`;

const htmlPath = join(tmpdir(), `portfolio-cv-${lang}-${Date.now()}.html`);
writeFileSync(htmlPath, html, 'utf8');

/* ---------- 4. PDF ---------- */
const outDir = join(root, 'public');
mkdirSync(outDir, { recursive: true });
const outPdf = join(outDir, `pablo-antxia-portfolio-${lang}.pdf`);

try {
  execFileSync(
    browser,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--no-pdf-header-footer',
      '--virtual-time-budget=4000',
      `--print-to-pdf=${outPdf}`,
      pathToFileURL(htmlPath).href,
    ],
    { stdio: 'pipe', timeout: 90_000 }
  );

  /* ---------- 5. Vista previa PNG (para revisar sin abrir el PDF) ---------- */
  if (process.argv.includes('--preview')) {
    const outPng = join(root, 'temp', 'pdf-preview.png');
    mkdirSync(dirname(outPng), { recursive: true });
    execFileSync(
      browser,
      [
        '--headless=new',
        '--disable-gpu',
        '--no-sandbox',
        '--hide-scrollbars',
        '--window-size=794,1123',
        '--virtual-time-budget=4000',
        `--screenshot=${outPng}`,
        pathToFileURL(htmlPath).href,
      ],
      { stdio: 'pipe', timeout: 90_000 }
    );
    console.log(`[pdf] vista previa -> ${outPng}`);
  }

  console.log(`[pdf] ${lang.toUpperCase()} -> public/pablo-antxia-portfolio-${lang}.pdf`);
} catch (err) {
  // Nunca tumbamos el build por el PDF: si falla, se queda el anterior.
  console.warn(`[pdf] aviso: ${err instanceof Error ? err.message : err}`);
  if (process.argv.includes('--strict')) process.exitCode = 1;
} finally {
  unlinkSync(htmlPath);
}

