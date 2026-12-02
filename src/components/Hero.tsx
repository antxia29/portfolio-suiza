import type { Copy } from '../content';

export default function Hero({ t }: { t: Copy['hero'] }) {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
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
        <div className="hero-media">
          <img
            src="/img/pcb-layout.webp"
            alt="PCB-Layout der Seaquenz-Platine"
            width={1070}
            height={1048}
            {...{ fetchpriority: 'high' }}
          />
          <span className="media-tag">UAV · Seaquenz</span>
        </div>
      </div>
    </section>
  );
}
