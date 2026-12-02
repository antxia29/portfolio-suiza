"""Prepara las fotos informales de la pagina oculta.

Que hace:
  1. Lee `Seaquenz/informal/` (las fotos originales, fuera del repo publico).
  2. Convierte cada una a WebP optimizado en `public/img/informal/`.
  3. Genera `src/intern/photos.generated.ts` con la lista ya ordenada.

Para anadir fotos: copialas en `Seaquenz/informal/` y ejecuta `npm run fotos`.
El orden y los pies de foto se editan en `src/intern/informal-captions.json`
(las que no esten ahi van al final, sin pie de foto).

Se ejecuta solo antes de `npm run build`. Si no hay Python o Pillow, no
rompe nada: se queda el archivo generado que ya esta en el repo.
"""
import json
import os
import re
import sys

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_DIR = os.path.join(BASE, 'Seaquenz', 'informal')
OUT_DIR = os.path.join(BASE, 'public', 'img', 'informal')
CAPTIONS = os.path.join(BASE, 'src', 'intern', 'informal-captions.json')
GENERATED = os.path.join(BASE, 'src', 'intern', 'photos.generated.ts')

# No se publican: son capturas del software interno de la estacion de tierra.
EXCLUDE = ('IMG-20260611-WA0002.jpg', 'IMG-20260611-WA0003.jpg')

EXTS = ('.jpg', '.jpeg', '.png', '.webp')
MAX_SIDE = 1400
QUALITY = 78


def slug(name):
    return re.sub(r'[^a-z0-9]+', '-', os.path.splitext(name)[0].lower()).strip('-')


def main():
    try:
        from PIL import Image
    except ImportError:
        print('[fotos] aviso: falta Pillow, se mantiene la lista anterior')
        return 0

    if not os.path.isdir(SRC_DIR):
        print('[fotos] no existe Seaquenz/informal/, nada que hacer')
        return 0

    captions = {}
    if os.path.exists(CAPTIONS):
        with open(CAPTIONS, encoding='utf-8') as f:
            captions = json.load(f)

    found = [f for f in os.listdir(SRC_DIR) if f.lower().endswith(EXTS) and f not in EXCLUDE]

    # Primero las que estan en el JSON (en su orden), luego el resto.
    ordered = [f for f in captions if f in found]
    ordered += sorted(f for f in found if f not in ordered)

    if not ordered:
        print('[fotos] no hay fotos que procesar')
        return 0

    os.makedirs(OUT_DIR, exist_ok=True)

    entries = []
    for name in ordered:
        src = os.path.join(SRC_DIR, name)
        dst_name = slug(name) + '.webp'
        dst = os.path.join(OUT_DIR, dst_name)
        try:
            im = Image.open(src).convert('RGB')
        except Exception as exc:  # imagen corrupta o formato no soportado
            print(f'[fotos] aviso: no se pudo abrir {name}: {exc}')
            continue
        w, h = im.size
        scale = min(1.0, MAX_SIDE / max(w, h))
        if scale < 1.0:
            im = im.resize((round(w * scale), round(h * scale)), Image.LANCZOS)
        im.save(dst, 'WEBP', quality=QUALITY, method=6)

        caption = captions.get(name, '')
        entries.append(
            {
                'src': f'/img/informal/{dst_name}',
                'alt': caption or 'Foto aus dem Arbeitsalltag',
                'caption': caption,
            }
        )

    lines = [
        '// GENERADO por scripts/build-informal.py — no editar a mano.',
        '// Para cambiar el orden o los pies de foto: src/intern/informal-captions.json',
        '',
        'export type Photo = {',
        '  src: string;',
        '  alt: string;',
        '  caption: string;',
        '};',
        '',
        'export const photos: Photo[] = [',
    ]
    for e in entries:
        src = e['src'].replace("'", "\\'")
        alt = e['alt'].replace("'", "\\'")
        cap = e['caption'].replace("'", "\\'")
        lines.append(f"  {{ src: '{src}', alt: '{alt}', caption: '{cap}' }},")
    lines.append('];')
    lines.append('')

    with open(GENERATED, 'w', encoding='utf-8', newline='\n') as f:
        f.write('\n'.join(lines))

    print(f'[fotos] {len(entries)} fotos -> public/img/informal/')
    return 0


if __name__ == '__main__':
    sys.exit(main())
