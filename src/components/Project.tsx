import { useState, type CSSProperties } from 'react';
import type { Copy } from '../content';
import { asset } from '../asset';
import Lightbox from './Lightbox';

export default function Project({ t }: { t: Copy['project'] }) {
  const [open, setOpen] = useState<number | null>(null);
  const total = t.images.length;
  const mid = (total - 1) / 2;
  // El abanico se ajusta solo al número de fotos, para que las de los extremos
  // no se salgan de la pantalla.
  const maxAbs = Math.max(mid, 0.5);
  const spread = {
    '--spread-rest': `${(100 / maxAbs).toFixed(2)}%`,
    '--spread-hover': `${(118 / maxAbs).toFixed(2)}%`,
  } as CSSProperties;

  return (
    <section id="project" className="section" data-reveal>
      <div className="container section-grid">
        <div className="section-head">
          <span className="section-num">03</span>
          <div className="section-kicker">{t.kicker}</div>
        </div>
        <div className="section-body">
          <h2>{t.title}</h2>
          <p className="lead">{t.intro}</p>

          <div className="coverflow" style={spread}>
            {t.images.map((img, i) => {
              const offset = i - mid;
              const abs = Math.abs(offset);
              return (
                <button
                  key={img.src}
                  type="button"
                  className="cover"
                  style={
                    {
                      '--offset': offset,
                      '--abs': abs,
                      '--z': 10 - Math.round(abs),
                    } as CSSProperties
                  }
                  onClick={() => setOpen(i)}
                  aria-label={img.caption}
                >
                  <img src={asset(img.src)} alt={img.alt} />
                  <span className="cover-caption">{img.caption}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <Lightbox images={t.images} index={open} label={t.title} onChange={setOpen} />
    </section>
  );
}
