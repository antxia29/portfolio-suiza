import type { Copy } from '../content';
import { asset } from '../asset';

export default function Education({ t }: { t: Copy['education'] }) {
  return (
    <section id="education" className="section" data-reveal>
      <div className="container section-grid">
        <div className="section-head">
          <span className="section-num">04</span>
          <div className="section-kicker">{t.kicker}</div>
        </div>
        <div className="section-body">
          <h2>{t.title}</h2>
          {t.items.map((item, i) => (
            <div className="edu" key={i}>
              <div className="edu-logo">
                <img src={asset(item.logo)} alt={item.logoAlt} />
              </div>
              <div className="edu-text">
                <h3>{item.school}</h3>
                <span className="meta">
                  {item.degree} · {item.period}
                  {item.note ? ` · ${item.note}` : ''}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
