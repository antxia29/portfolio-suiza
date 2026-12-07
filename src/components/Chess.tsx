import { useCallback, useState } from 'react';
import type { Copy, ProjectImage } from '../content';
import { asset } from '../asset';
import Lightbox from './Lightbox';
import Coverflow from './Coverflow';

interface Viewer {
  images: ProjectImage[];
  index: number;
}

export default function Chess({ t }: { t: Copy['chess'] }) {
  const [viewer, setViewer] = useState<Viewer | null>(null);

  const handleChange = useCallback((index: number | null) => {
    setViewer((v) => (v === null || index === null ? null : { ...v, index }));
  }, []);

  return (
    <section id="chess" className="section" data-reveal>
      <div className="container section-grid">
        <div className="section-head">
          <span className="section-num">03</span>
          <div className="section-kicker">{t.kicker}</div>
        </div>
        <div className="section-body">
          <h2>{t.title}</h2>
          <p className="lead">{t.intro}</p>

          <ol className="tl">
            {t.entries.map((e) => (
              <li className={`tl-item${e.next ? ' is-next' : ''}`} key={e.when}>
                <span className="tl-when">{e.when}</span>
                <div className="tl-body">
                  <h3>{e.title}</h3>
                  <p>{e.text}</p>

                  {e.photos && (
                    <div className="tl-photos">
                      {e.photos.map((p, i) => (
                        <button
                          type="button"
                          className="tl-photo"
                          key={p.src}
                          onClick={() => setViewer({ images: e.photos!, index: i })}
                          aria-label={p.caption}
                        >
                          <img src={asset(p.src)} alt={p.alt} loading="lazy" />
                          <span className="tl-photo-caption">{p.caption}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>

          <div className="chess-figs">
            <span className="chess-figs-label">{t.figuresLabel}</span>
            <Coverflow
              images={t.figures}
              fit="contain"
              onOpen={(index) => setViewer({ images: t.figures, index })}
            />
          </div>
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
