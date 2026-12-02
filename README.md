# Portfolio — Pablo Antxia

Portfolio personal, bilingüe **DE / EN**, publicado en GitHub Pages con un workflow
de GitHub Actions. Cada `git push` a `main` compila y publica solo.

- Web: **https://antxia29.github.io/portfolio-suiza/**
- Página oculta (no enlazada, `noindex`): `/intern/`
- Repositorio: https://github.com/antxia29/portfolio-suiza

## Estructura

```
index.html                 entrada de la web principal
intern/index.html          entrada de la página oculta (no enlazada, noindex)

src/content.ts             TODO el texto DE/EN y los datos reales
src/App.tsx                idioma (localStorage), cabecera y secciones
src/components/            Hero, About, Experience, Project, Education, Skills, Contacto
src/styles.css             estilos de la web
src/fonts.css              @font-face de las fuentes locales (sin hotlinks)
src/asset.ts               prefijo de rutas para que funcione en subcarpeta

src/intern/                página oculta: fotos, vídeos y documentos
  videos.ts                lista de vídeos de YouTube (editar aquí)
  informal-captions.json   orden y pies de foto
  photos.generated.ts      GENERADO, no editar a mano

scripts/build-pdf.mjs      genera el PDF desde content.ts
scripts/build-informal.py  optimiza las fotos informales
scripts/prebuild.mjs       ejecuta lo anterior antes del build

public/img/                imágenes optimizadas (esquemático pixelado incluido)
public/pablo-antxia-portfolio-{de,en}.pdf
.github/workflows/deploy.yml
```

## Editar contenido

Todo el texto está en `src/content.ts` (objetos `de` y `en`). Se cambia ahí y se
hace `git push`; no hay nada escrito a mano en el HTML.

## Comandos

```bash
npm run dev      # servidor local
npm run build    # PDF (de + en), fotos informales y build
npm run pdf      # solo el PDF  (npm run pdf -- en  para inglés)
npm run fotos    # solo las fotos informales
```

El `prebuild` nunca rompe la compilación: si no encuentra Chrome o Python, se queda
el archivo que ya estaba generado.

## Fotos informales

1. Copia las fotos en `Seaquenz/informal/` (carpeta **no** publicada).
2. `npm run fotos`

Se convierten a WebP, se ordenan según `src/intern/informal-captions.json` y
aparecen en `/intern/`. Las que no estén en ese JSON van al final, sin pie de foto.
`IMG-20260611-WA0002.jpg` y `WA0003` están excluidas a propósito: son capturas del
software interno de la estación de tierra.

## Vídeos

En `src/intern/videos.ts`, con el ID de YouTube (lo que va después de `v=`). Se
incrustan con `youtube-nocookie.com`, así que no cargan cookies hasta darle al play.

## PDF

`npm run build` regenera `public/pablo-antxia-portfolio-de.pdf` y `-en.pdf` a partir
de `content.ts` (una hoja A4, Chrome/Edge headless). No hay que mantenerlo a mano.

## Publicar

```bash
git add -A
git commit -m "lo que sea"
git push
```

GitHub Actions compila con `--base=/portfolio-suiza/` y publica en Pages.

## Criterios de diseño

- Cero datos inventados: todo sale del CV real.
- Cero testimonios falsos, cero contadores, cero premios.
- Fuentes locales, imágenes locales, cero hotlinks.
- Alemán natural (B2), inglés humanizado.
