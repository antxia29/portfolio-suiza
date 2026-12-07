import type { CSSProperties } from 'react';
import type { ProjectImage } from '../content';
import { asset } from '../asset';

interface Props {
  images: ProjectImage[];
  onOpen: (index: number) => void;
  fit?: 'cover' | 'contain';
  bleed?: boolean;
  small?: boolean;
}

/**
 * Abanico de fotos en perspectiva. Es el mismo gesto que tenía la sección de
 * la placa del UAV: las tarjetas se separan al pasar el ratón y la de delante
 * se abre sin moverse de sitio (si se moviera al centro, el ratón dejaría de
 * estar encima y entraría en un bucle de abrir y cerrar).
 */
export default function Coverflow({ images, onOpen, fit = 'cover', bleed, small }: Props) {
  const total = images.length;
  const mid = (total - 1) / 2;
  // El abanico se ajusta al número de fotos para que las de los extremos no se
  // salgan del contenedor.
  const maxAbs = Math.max(mid, 0.5);

  const spread = {
    '--spread-rest': `${Math.min(100 / maxAbs, 58).toFixed(2)}%`,
    '--spread-hover': `${Math.min(118 / maxAbs, 72).toFixed(2)}%`,
  } as CSSProperties;

  return (
    <div
      className={`cf${bleed ? ' cf--bleed' : ''}${small ? ' cf--sm' : ''}${
        fit === 'contain' ? ' cf--contain' : ''
      }`}
      style={spread}
    >
      {images.map((img, i) => {
        const offset = i - mid;
        const abs = Math.abs(offset);
        return (
          <button
            key={img.src}
            type="button"
            className="cf-card"
            style={
              {
                '--offset': offset,
                '--abs': abs,
                '--z': 10 - Math.round(abs),
              } as CSSProperties
            }
            onClick={() => onOpen(i)}
            aria-label={img.caption}
          >
            <img src={asset(img.src)} alt={img.alt} loading="lazy" />
            <span className="cf-caption">{img.caption}</span>
          </button>
        );
      })}
    </div>
  );
}
