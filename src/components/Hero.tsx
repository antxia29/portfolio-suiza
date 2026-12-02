import type { Copy } from '../content';

export default function Hero({ t }: { t: Copy['hero'] }) {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <span className="hero-badge">{t.badge}</span>
        <h1>
          Pablo
          <br />
          Antxia
        </h1>
        <p className="role">{t.role}</p>
        <p className="tagline">{t.tagline}</p>
        <a href="#contact" className="cta">
          {t.cta}
        </a>
      </div>
    </section>
  );
}
