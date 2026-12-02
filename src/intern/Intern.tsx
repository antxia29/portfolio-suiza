import { useEffect, useRef, useState, type FormEvent } from 'react';
import { asset } from '../asset';

type Lang = 'de' | 'en';

const copy = {
  de: {
    badge: 'Intern',
    title: 'Geschützt',
    unlockedTitle: 'Rohmaterial',
    intro:
      'Hier liegen Rohmaterial und Unterlagen, die nicht öffentlich sind: Fotos aus der Werkstatt, Testflüge und das Empfehlungsschreiben.',
    passLabel: 'Passwort',
    passHint: 'Steht nicht im Code und nicht im Repository. Alles ist verschlüsselt.',
    open: 'Entsperren',
    working: 'Wird entschlüsselt …',
    wrong: 'Falsches Passwort.',
    missing: 'Der verschlüsselte Inhalt ist nicht erreichbar.',
    videosTitle: 'Videos',
    videosNote: 'Ungeschnitten, ohne Musik.',
    noVideos: 'Noch keine Videos hinterlegt.',
    photosTitle: 'Fotos',
    photosNote: 'Werkstatt, Testflüge, fliegender Aufbau.',
    docsTitle: 'Dokumente',
    docsNote: 'Zum Anschauen und Herunterladen.',
    letterTitle: 'Empfehlungsschreiben',
    letterMeta: 'PDF · 1 Seite · unterschrieben',
    download: 'Herunterladen',
    lock: 'Wieder sperren',
    back: 'Zurück zum Portfolio',
    foot: 'Nicht verlinkt · nicht indexiert · verschlüsselt',
  },
  en: {
    badge: 'Intern',
    title: 'Protected',
    unlockedTitle: 'Raw material',
    intro:
      'Raw material and documents that are not public: workshop photos, test flights and the letter of recommendation.',
    passLabel: 'Password',
    passHint: 'Not in the code and not in the repository. Everything is encrypted.',
    open: 'Unlock',
    working: 'Decrypting …',
    wrong: 'Wrong password.',
    missing: 'The encrypted content is not reachable.',
    videosTitle: 'Videos',
    videosNote: 'Uncut, no music.',
    noVideos: 'No videos yet.',
    photosTitle: 'Photos',
    photosNote: 'Workshop, test flights, the flying prototype.',
    docsTitle: 'Documents',
    docsNote: 'To read or download.',
    letterTitle: 'Letter of recommendation',
    letterMeta: 'PDF · 1 page · signed',
    download: 'Download',
    lock: 'Lock again',
    back: 'Back to the portfolio',
    foot: 'Not linked · not indexed · encrypted',
  },
} as const;

type VideoItem = { id: string; title: string; note: string; tag?: string };
type PhotoEntry = { mime: string; offset: number; length: number; caption: string };
type DocEntry = { mime: string; offset: number; length: number; name: string };

type Unlocked = {
  photos: { url: string; caption: string }[];
  documents: { url: string; name: string }[];
  videos: VideoItem[];
};

async function unlock(password: string): Promise<Unlocked> {
  const res = await fetch(asset('/intern-xytva/vault.bin'), { cache: 'no-store' });
  if (!res.ok) throw new Error('missing');

  const bytes = new Uint8Array(await res.arrayBuffer());
  if (String.fromCharCode(...bytes.slice(0, 4)) !== 'PV1\n') throw new Error('format');

  const dv = new DataView(bytes.buffer);
  const iterations = dv.getUint32(4);
  const saltLen = bytes[8];
  const ivLen = bytes[9];
  const tagLen = bytes[10];

  let p = 12;
  const salt = bytes.slice(p, (p += saltLen));
  const iv = bytes.slice(p, (p += ivLen));
  const tag = bytes.slice(p, (p += tagLen));
  const ct = bytes.slice(p);

  const sealed = new Uint8Array(ct.length + tag.length);
  sealed.set(ct, 0);
  sealed.set(tag, ct.length);

  const baseKey = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveKey']
  );
  const key = await crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['decrypt']
  );
  const plainBuf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, sealed);
  const plain = new Uint8Array(plainBuf);

  const metaLen = new DataView(plainBuf).getUint32(0);
  const meta = JSON.parse(new TextDecoder().decode(plain.slice(4, 4 + metaLen))) as {
    photos: PhotoEntry[];
    documents: DocEntry[];
    videos: VideoItem[];
  };
  const start = 4 + metaLen;

  const slice = (offset: number, length: number) =>
    plain.slice(start + offset, start + offset + length);

  return {
    photos: (meta.photos ?? []).map((e) => ({
      url: URL.createObjectURL(new Blob([slice(e.offset, e.length)], { type: e.mime })),
      caption: e.caption,
    })),
    documents: (meta.documents ?? []).map((e) => ({
      url: URL.createObjectURL(new Blob([slice(e.offset, e.length)], { type: e.mime })),
      name: e.name,
    })),
    videos: meta.videos ?? [],
  };
}

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'de';
  const saved = window.localStorage.getItem('lang');
  if (saved === 'de' || saved === 'en') return saved;
  return navigator.language.slice(0, 2).toLowerCase() === 'en' ? 'en' : 'de';
}

export default function Intern() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<Unlocked | null>(null);
  const urls = useRef<string[]>([]);
  const t = copy[lang];

  useEffect(() => {
    window.localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    return () => {
      urls.current.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!password || busy) return;
    setBusy(true);
    setError(null);
    try {
      const result = await unlock(password);
      urls.current = [
        ...result.photos.map((p) => p.url),
        ...result.documents.map((d) => d.url),
      ];
      setData(result);
      setPassword('');
    } catch (err) {
      const msg = err instanceof Error && err.message === 'missing' ? t.missing : t.wrong;
      setError(msg);
    } finally {
      setBusy(false);
    }
  };

  const lock = () => {
    urls.current.forEach((u) => URL.revokeObjectURL(u));
    urls.current = [];
    setData(null);
    setError(null);
  };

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
        {!data ? (
          <div className="i-gate">
            <h1>{t.title}</h1>
            <p className="i-intro">{t.intro}</p>

            <form className="i-form" onSubmit={submit}>
              <label htmlFor="pass">{t.passLabel}</label>
              <div className="i-form-row">
                <input
                  id="pass"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  autoFocus
                  placeholder="••••••••"
                />
                <button type="submit" disabled={busy || !password}>
                  {busy ? t.working : t.open}
                </button>
              </div>
              {error && (
                <p className="i-error" role="alert">
                  {error}
                </p>
              )}
              <p className="i-hint">{t.passHint}</p>
            </form>
          </div>
        ) : (
          <>
            <div className="i-open-head">
              <h1>{t.unlockedTitle}</h1>
              <button type="button" className="i-lock" onClick={lock}>
                {t.lock}
              </button>
            </div>

            {data.videos.length > 0 ? (
              <section className="i-videos">
                <h2 className="i-h2">{t.videosTitle}</h2>
                <p className="i-sub">{t.videosNote}</p>
                <div className="i-grid">
                  {data.videos.map((v) => (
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
                      <h3>{v.title}</h3>
                      {v.note && <p>{v.note}</p>}
                      {v.tag && <span className="i-chip">{v.tag}</span>}
                    </article>
                  ))}
                </div>
              </section>
            ) : (
              <p className="i-sub i-empty-note">{t.noVideos}</p>
            )}

            {data.photos.length > 0 && (
              <section className="i-photos">
                <h2 className="i-h2">{t.photosTitle}</h2>
                <p className="i-sub">{t.photosNote}</p>
                <div className="i-photo-grid">
                  {data.photos.map((p, i) => (
                    <figure key={i} className="i-photo">
                      <img src={p.url} alt={p.caption} />
                      {p.caption && <figcaption>{p.caption}</figcaption>}
                    </figure>
                  ))}
                </div>
              </section>
            )}

            {data.documents.length > 0 && (
              <section className="i-docs">
                <h2 className="i-h2">{t.docsTitle}</h2>
                <p className="i-sub">{t.docsNote}</p>
                {data.documents.map((d, i) => (
                  <a key={i} className="i-doc" href={d.url} download={d.name}>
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
                    <span className="i-doc-cta">{t.download} ↓</span>
                  </a>
                ))}
              </section>
            )}
          </>
        )}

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
