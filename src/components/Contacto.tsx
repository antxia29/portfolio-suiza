import type { Copy } from '../content';

export default function Contacto({ t }: { t: Copy['contact'] }) {
  return (
    <section id="contact" className="section" data-reveal>
      <div className="container section-grid">
        <div className="section-head">
          <span className="section-num">07</span>
          <div className="section-kicker">{t.kicker}</div>
        </div>
        <div className="section-body">
          <h2>{t.title}</h2>
          <a className="contact-email" href={`mailto:${t.email}`}>
            {t.email}
          </a>
          <div className="contact-lines">
            <span>
              <a href={t.phoneHref}>{t.phone}</a>
            </span>
            <span>
              <a href={t.whatsappHref}>{t.whatsapp}</a>
            </span>
            <span>{t.location}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
