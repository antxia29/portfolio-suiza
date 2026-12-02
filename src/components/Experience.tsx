import type { Copy } from '../content';

export default function Experience({ t }: { t: Copy['experience'] }) {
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
            <div className="card" key={i}>
              <h3>{item.role}</h3>
              <span className="meta">
                {item.org} · {item.period}
              </span>
              <ul>
                {item.bullets.map((b, j) => (
                  <li key={j}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
