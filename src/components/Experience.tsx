import { useCallback, useState } from 'react';
import type { Copy, ProjectImage } from '../content';
import { asset } from '../asset';
import Lightbox from './Lightbox';

interface Viewer {
  images: ProjectImage[];
  index: number;
}

export default function Experience({ t }: { t: Copy['experience'] }) {
  const [viewer, setViewer] = useState<Viewer | null>(null);

  const handleChange = useCallback((index: number | null) => {
    setViewer((v) => (v === null || index === null ? null : { ...v, index }));
  }, []);

  return (
    <section id="experience" className="section" data-reveal>
      <div className="container section-grid">
        <div className="section-head">
          <span className="section-num">02</span>
          <div className="section-kicker">{t.kicker}</div>
        </div>
        <div className="section-body">
          <h2>{t.title}</h2>
          {t.items.map((item, i) => (
            <div className="exp" key={i}>
              {item.logo && (
                <div className="exp-logo">
                  <img src={asset(item.logo)} alt={item.logoAlt ?? ''} />
                </div>
              )}
              <div className="exp-text">
                <h3>{item.role}</h3>
                <span className="meta">
                  {item.org} · {item.period}
                </span>
                {item.bullets.length > 0 && (
                  <ul>
                    {item.bullets.map((b, j) => (
                      <li key={j}>{b}</li>
                    ))}
                  </ul>
                )}
                {item.note && <p className="exp-note">{item.note}</p>}
                {item.images && item.images.length > 0 && (
                  <div className="exp-gallery">
                    {item.images.map((img, j) => (
                      <button
                        type="button"
                        className="exp-thumb"
                        key={img.src}
                        onClick={() => setViewer({ images: item.images!, index: j })}
                        aria-label={img.caption}
                      >
                        <img src={asset(img.src)} alt={img.alt} loading="lazy" />
                      </button>
                    ))}
                  </div>
                )}
                {item.mosaic && item.mosaic.length > 0 && (
                  <div className="exp-mosaic-wrap">
                    {item.mosaicLabel && (
                      <span className="exp-mosaic-label">{item.mosaicLabel}</span>
                    )}
                    <div className="exp-mosaic">
                      {[0, 1].map((col) => (
                        <div className="exp-mosaic-col" key={col}>
                          {item.mosaic!
                            .filter((_, j) => j % 2 === col)
                            .map((img, k) => (
                              <button
                                type="button"
                                className="exp-mosaic-item"
                                key={img.src}
                                onClick={() => setViewer({ images: item.mosaic!, index: col + k * 2 })}
                                aria-label={img.caption}
                              >
                                <img src={asset(img.src)} alt={img.alt} loading="lazy" />
                              </button>
                            ))}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Lightbox
        images={viewer?.images ?? []}
        index={viewer?.index ?? null}
        label={t.title}
        onChange={handleChange}
      />
    </section>
  );
}
