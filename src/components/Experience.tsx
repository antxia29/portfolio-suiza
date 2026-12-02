import type { Copy } from '../content';
import { asset } from '../asset';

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
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
