import type { Copy } from '../content';
import { asset } from '../asset';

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
        <div className="hero-actions">
          <a href="#contact" className="cta">
            {t.cta}
          </a>
          <a href={asset(t.pdf)} className="cta-ghost" download>
            {t.pdfLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
