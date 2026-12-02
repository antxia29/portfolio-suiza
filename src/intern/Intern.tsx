import { useEffect, useState } from 'react';
import { videos } from './videos';
import { photos } from './photos.generated';
import { asset } from '../asset';

type Lang = 'de' | 'en';

const copy = {
  de: {
    badge: 'Intern',
    title: 'Rohmaterial',
    intro:
      'Ungeschnitten, ohne Musik, ohne Skript. Das hier ist das Material, das ich im Gespräch zeige, wenn jemand fragt: „Zeig mal, was du wirklich gemacht hast.“',
    empty: 'Noch keine Videos hinterlegt.',
    emptyNote: 'Sobald die ersten Clips auf YouTube liegen, erscheinen sie hier.',
    photosTitle: 'Fotos',
    photosNote: 'Werkstatt, Testflüge, fliegender Aufbau.',
    docsTitle: 'Dokumente',
    docsNote: 'Zum Anschauen und Herunterladen.',
    letterTitle: 'Empfehlungsschreiben',
    letterMeta: 'PDF · 1 Seite · unterschrieben',
    letterCta: 'Herunterladen',
    back: 'Zurück zum Portfolio',
    foot: 'Nicht verlinkt · nicht indexiert',
  },
  en: {
    badge: 'Intern',
    title: 'Raw material',
    intro:
      "Uncut, no music, no script. This is what I open in an interview when someone asks: “Show me what you actually built.”",
    empty: 'No videos yet.',
    emptyNote: 'They will appear here as soon as the first clips are on YouTube.',
    photosTitle: 'Photos',
    photosNote: 'Workshop, test flights, the flying prototype.',
    docsTitle: 'Documents',
    docsNote: 'To read or download.',
    letterTitle: 'Letter of recommendation',
    letterMeta: 'PDF · 1 page · signed',
    letterCta: 'Download',
    back: 'Back to the portfolio',
    foot: 'Not linked · not indexed',
  },
} as const;

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'de';
  const saved = window.localStorage.getItem('lang');
  if (saved === 'de' || saved === 'en') return saved;
  return navigator.language.slice(0, 2).toLowerCase() === 'en' ? 'en' : 'de';
}

export default function Intern() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const t = copy[lang];

  useEffect(() => {
    window.localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <>
      <header className="i-header">
        <div className="i-wrap i-header-inner">
          <a href={import.meta.env.BASE_URL} className="i-brand">
            Pablo Antxia
            <span className="i-tag">{t.badge}</span>
          </a>
          <div className="i-lang">
            <button
              type="button"
              className={lang === 'de' ? 'on' : ''}
              onClick={() => setLang('de')}
              aria-pressed={lang === 'de'}
            >
              DE
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              className={lang === 'en' ? 'on' : ''}
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      <main className="i-wrap i-main">
        <h1>{t.title}</h1>
        <p className="i-intro">{t.intro}</p>

        {videos.length === 0 ? (
          <div className="i-empty">
            <p className="i-empty-title">{t.empty}</p>
            <p className="i-empty-note">{t.emptyNote}</p>
          </div>
        ) : (
          <div className="i-grid">
            {videos.map((v) => (
              <article className="i-card" key={v.id}>
                <div className="i-frame">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${v.id}?rel=0&modestbranding=1`}
                    title={v.title}
                    loading="lazy"
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <h2>{v.title}</h2>
                {v.note && <p>{v.note}</p>}
                {v.tag && <span className="i-chip">{v.tag}</span>}
              </article>
            ))}
          </div>
        )}

        {photos.length > 0 && (
          <section className="i-photos">
            <h2 className="i-h2">{t.photosTitle}</h2>
            <p className="i-sub">{t.photosNote}</p>
            <div className="i-photo-grid">
              {photos.map((p) => (
                <figure key={p.src} className="i-photo">
                  <img src={asset(p.src)} alt={p.alt} />
                  {p.caption && <figcaption>{p.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </section>
        )}

        <section className="i-docs">
          <h2 className="i-h2">{t.docsTitle}</h2>
          <p className="i-sub">{t.docsNote}</p>
          <a
            className="i-doc"
            href={asset('/empfehlungsschreiben.pdf')}
            download="Empfehlungsschreiben-Pablo-Antxia-Seaquenz.pdf"
          >
            <span className="i-doc-icon" aria-hidden="true">
              PDF
            </span>
            <span className="i-doc-body">
              <span className="i-doc-kicker">
                Seaquenz · Xabier Ochoa de Eribe, Director
              </span>
              <span className="i-doc-title">{t.letterTitle}</span>
              <span className="i-doc-meta">{t.letterMeta}</span>
            </span>
            <span className="i-doc-cta">{t.letterCta} ↓</span>
          </a>
        </section>

        <a className="i-back" href={import.meta.env.BASE_URL}>
          ← {t.back}
        </a>
      </main>

      <footer className="i-footer">
        <div className="i-wrap i-footer-inner">
          <span>Pablo Antxia · 2026</span>
          <span>{t.foot}</span>
        </div>
      </footer>
    </>
  );
}
