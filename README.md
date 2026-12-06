# Portfolio — Pablo Antxia

Portfolio personal, bilingüe **DE / EN**, publicado en GitHub Pages con un workflow
de GitHub Actions. Cada `git push` a `main` compila y publica solo.

- Web: **https://antxia29.github.io/portfolio-suiza/**
- Página protegida: `/intern-xytva/` (contraseña, contenido cifrado)
- Repositorio: https://github.com/antxia29/portfolio-suiza

## Estructura

```
index.html                 entrada de la web principal
intern-xytva/index.html          entrada de la página protegida (noindex)

src/content.ts             TODO el texto DE/EN y los datos reales
src/App.tsx                idioma (localStorage), cabecera y secciones
src/components/            Hero, About, Experience, Project, Chess, Education, Skills, Contacto, Lightbox
src/styles.css             estilos de la web
src/fonts.css              @font-face de las fuentes locales (sin hotlinks)
src/asset.ts               prefijo de rutas para que funcione en subcarpeta

src/intern/Intern.tsx      página protegida: puerta + descifrado en el navegador
src/intern/intern.css

privado/                   NO se sube nunca (gitignored)
  .intern-pass             contraseña
  empfehlungsschreiben.pdf carta firmada
  informal/                fotos optimizadas
  informal.json            manifiesto generado
  informal-captions.json   orden y pies de foto
  videos.json              IDs de YouTube

public/intern-xytva/vault.bin    sale de privado/, cifrado con AES-256-GCM

scripts/build-pdf.mjs      genera el PDF desde content.ts
scripts/build-informal.py  optimiza las fotos a privado/informal/
scripts/build-vault.mjs    cifra privado/ -> public/intern-xytva/vault.bin
scripts/prebuild.mjs       ejecuta lo anterior antes del build

public/img/                imágenes públicas (esquemático pixelado incluido)
public/pablo-antxia-portfolio-{de,en}.pdf
.github/workflows/deploy.yml
```

## Editar contenido

Todo el texto está en `src/content.ts` (objetos `de` y `en`). Se cambia ahí y se
hace `git push`; no hay nada escrito a mano en el HTML.

## Comandos

```bash
npm run dev      # servidor local
npm run build    # PDF (de + en), fotos, cifrado y build
npm run pdf      # solo el PDF  (npm run pdf -- en  para inglés)
npm run fotos    # solo las fotos -> privado/informal/
npm run vault    # solo el cifrado -> public/intern-xytva/vault.bin
```

El `prebuild` nunca rompe la compilación: si falta Chrome, Python o la contraseña,
se queda el archivo que ya estaba generado.

## Página protegida (/intern-xytva/)

El contenido **no está en claro en el repositorio**. `npm run vault` lo cifra con
AES-256-GCM y una clave derivada por PBKDF2-SHA256 (310.000 iteraciones) de la
contraseña que está en `privado/.intern-pass`. Esa contraseña no se publica en
ningún sitio: el navegador la pide en `/intern-xytva/` y descifra en local.

Consecuencias:

- Sin la contraseña, `vault.bin` es un bloque de bytes inútiles.
- Quien lea el código ve el algoritmo, no la clave.
- Si se pierde la contraseña, el contenido se regenera desde `privado/` (que sí
  está en el disco). No hay nada irrecuperable.

### Cambiar la contraseña

1. Edita `privado/.intern-pass` (una línea, mínimo 8 caracteres).
2. `npm run vault`
3. `git add public/intern-xytva/vault.bin && git commit && git push`

## Fotos y vídeos

1. Copia las fotos en `Seaquenz/informal/` (carpeta local, no publicada).
2. `npm run fotos` → se optimizan a `privado/informal/`.
3. El orden y los pies de foto, en `privado/informal-captions.json`.

Vídeos: en `privado/videos.json`, con el ID de YouTube (lo que va después de `v=`).
Se incrustan con `youtube-nocookie.com`.

`IMG-20260611-WA0002.jpg` y `WA0003` están excluidas a propósito: son capturas del
software interno de la estación de tierra.

Después de tocar fotos o vídeos: `npm run vault` y push.

## PDF

`npm run build` regenera `public/pablo-antxia-portfolio-de.pdf` y `-en.pdf` a partir
de `content.ts` (una hoja A4, Chrome/Edge headless). No hay que mantenerlo a mano.

## Publicar

```bash
git add -A
git commit -m "lo que sea"
git push
```

GitHub Actions compila con `--base=/portfolio-suiza/` y publica en Pages. El workflow
no ejecuta el `prebuild`, así que usa el `vault.bin` y los PDFs ya generados.

## Criterios de diseño

- Cero datos inventados: todo sale del CV real.
- Cero testimonios falsos, cero contadores, cero premios.
- Fuentes locales, imágenes locales, cero hotlinks.
- Alemán natural (B2), inglés humanizado.
