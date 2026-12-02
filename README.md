# Portfolio suiza

Web sencilla, mobile-first, estilo suizo/minimalista. Desplegada en Vercel.

## Estructura
```
public/resumen.html   # versión imprimible a PDF (resumen para RRHH)
src/App.tsx            # secciones y navegación
src/components/        # Hero, About, DronesPracticas, Proyectos, Contacto, FooterBar
src/styles.css         # estilos (mobile first, hairlines, sin rounded-2xl)
index.html
vite.config.ts
tsconfig.json
```

## 1. Pon tus recursos reales (sustituye los placeholders)
Busca en `src/` y `public/` los textos entre corchetes `[...]` y réstalos por tus datos reales:
- Nombre, ciudad, email, tel., WhatsApp
- Sobre mí
- Prácticas en empresa de drones: fechas, tareas y resultados reales
- Proyectos

**Fotos:** pon tus imágenes locales en `public/img/` y usa `src="/img/nombre.jpg"`. Nada de hotlinks.

## 2. Resumen PDF para RRHH
Abre `public/resumen.html` en el navegador → Imprimir → guardar como PDF (destino "Guardar como PDF"). Guárdalo como `public/resumen.pdf` o envíalo directamente. Es una hoja A4 limpia sin navegación.

## 3. Desplegar en Vercel
Opción A (desde GitHub): sube el código a un repositorio y conéctalo a Vercel. Build command: `npm run build`, output directory: `dist`.
Opción B (CLI): `vercel` en esta carpeta.

## Scripts
- `npm run dev` — servidor local
- `npm run build` — `tsc --noEmit && vite build` (limpio)
- `npm run preview` — previsualizar el build

## Notas de diseño
- 0 tarjetas glass, 0 rounded-2xl, 0 iconos genéricos, 0 datos inventados.
- Todo el contenido debe ser real y verificable.
- Mobile first: prueba primero a 390 px.
