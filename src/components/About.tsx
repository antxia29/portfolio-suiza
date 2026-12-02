import type { Copy } from '../content';

export default function About({ t }: { t: Copy['about'] }) {
  return (
    <section id="about" className="section" data-reveal>
      <div className="container section-grid">
        <div className="section-head">
          <span className="section-num">01</span>
          <div className="section-kicker">{t.kicker}</div>
        </div>
        <div className="section-body">
          <h2>{t.title}</h2>
          {t.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
