# Portfolio suiza — Pablo Antxia

Web sencilla, mobile-first, estilo suizo/minimalista. Bilingüe **DE / EN** (selector en la cabecera). Desplegada en Vercel.

## Estructura
```
src/content.ts          # TODO el texto en alemán (B2) e inglés, datos reales
src/App.tsx             # estado de idioma (localStorage), navegación y secciones
src/components/         # Hero, About, Experience, Education, Skills, Contacto, FooterBar
src/styles.css          # estilos (mobile first, hairlines, sin rounded-2xl)
public/resumen.html     # resumen A4 bilingüe (DE/EN) para imprimir a PDF
index.html
vite.config.ts
vercel.json
```

## Editar contenido
Todo el texto vive en `src/content.ts` (objetos `de` y `en`). Para cambiar algo, edita ahí y vuelve a desplegar.

Datos reales ya cargados del CV:
- Pablo Antxia — Física y Electrotecnia (UPV/EHU, 4.º año), Erasmus KIT 2025-2026
- Prácticas Seaquenz: 04.2025–08.2025 (electrónica UAV) y 11.2025–07.2026 (4G, LiDAR, NVIDIA Jetson)
- Idiomas: ES/EU nativos, EN C1, DE B2.1
- Programación: Python, Fortran, Java, Arduino

## Resumen PDF para RRHH
Abre `public/resumen.html` en el navegador → elige DE o EN → Imprimir → Guardar como PDF. Una hoja A4 limpia, sin navegación.

## Desplegar
```bash
npm run build
vercel deploy --yes --prod --name portfolio-suiza
```
Producción: https://portfolio-suiza.vercel.app

## Notas de diseño
- 0 tarjetas glass, 0 rounded-2xl, 0 iconos genéricos, 0 datos inventados.
- Mobile first: probar primero a 390 px.
- Alemán natural (B2, sin florituras) e inglés humanizado.
