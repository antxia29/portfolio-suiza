import { useEffect, useState, type CSSProperties } from 'react';
import type { Copy } from '../content';
import { asset } from '../asset';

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

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((i) => (i === null ? i : (i + 1) % total));
      if (e.key === 'ArrowLeft')
        setOpen((i) => (i === null ? i : (i - 1 + total) % total));
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, total]);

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

      {open !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={t.title}
          onClick={() => setOpen(null)}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setOpen(null)}
            aria-label="Close"
          >
            ×
          </button>
          <button
            type="button"
            className="lightbox-nav prev"
            onClick={(e) => {
              e.stopPropagation();
              setOpen((open - 1 + total) % total);
            }}
            aria-label="Previous"
          >
            ←
          </button>
          <figure className="lightbox-figure" onClick={(e) => e.stopPropagation()}>
            <img src={asset(t.images[open].src)} alt={t.images[open].alt} />
            <figcaption>
              <span>{t.images[open].caption}</span>
              <span className="lightbox-count">
                {open + 1} / {total}
              </span>
            </figcaption>
          </figure>
          <button
            type="button"
            className="lightbox-nav next"
            onClick={(e) => {
              e.stopPropagation();
              setOpen((open + 1) % total);
            }}
            aria-label="Next"
          >
            →
          </button>
        </div>
      )}
    </section>
  );
}
