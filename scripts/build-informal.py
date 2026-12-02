"""Prepara las fotos informales de la pagina oculta.

Lee las fotos originales de `Seaquenz/informal/`, las convierte a WebP
optimizado en `privado/informal/` y escribe `privado/informal.json`.

Nada de esto acaba en la web tal cual: despues `scripts/build-vault.mjs` cifra
todo y es lo unico que se publica.

Para anadir fotos: copialas en `Seaquenz/informal/` y ejecuta `npm run fotos`.
El orden y los pies de foto se editan en `privado/informal-captions.json`.
"""
import json
import os
import re
import sys

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_DIR = os.path.join(BASE, 'Seaquenz', 'informal')
OUT_DIR = os.path.join(BASE, 'privado', 'informal')
CAPTIONS = os.path.join(BASE, 'privado', 'informal-captions.json')
MANIFEST = os.path.join(BASE, 'privado', 'informal.json')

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
        print('[fotos] aviso: falta Pillow, se mantiene el manifiesto anterior')
        return 0

    if not os.path.isdir(SRC_DIR):
        print('[fotos] no existe Seaquenz/informal/, nada que hacer')
        return 0

    captions = {}
    if os.path.exists(CAPTIONS):
        with open(CAPTIONS, encoding='utf-8') as f:
            captions = json.load(f)

    found = [f for f in os.listdir(SRC_DIR) if f.lower().endswith(EXTS) and f not in EXCLUDE]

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
        except Exception as exc:
            print(f'[fotos] aviso: no se pudo abrir {name}: {exc}')
            continue
        w, h = im.size
        scale = min(1.0, MAX_SIDE / max(w, h))
        if scale < 1.0:
            im = im.resize((round(w * scale), round(h * scale)), Image.LANCZOS)
        im.save(dst, 'WEBP', quality=QUALITY, method=6)

        caption = captions.get(name, '')
        entries.append({'file': dst_name, 'mime': 'image/webp', 'caption': caption})

    with open(MANIFEST, 'w', encoding='utf-8', newline='\n') as f:
        json.dump({'photos': entries}, f, ensure_ascii=False, indent=2)

    print(f'[fotos] {len(entries)} fotos -> privado/informal/')
    return 0


if __name__ == '__main__':
    sys.exit(main())
