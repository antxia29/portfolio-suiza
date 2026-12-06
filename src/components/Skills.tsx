import type { Copy } from '../content';

export default function Skills({ t }: { t: Copy['skills'] }) {
  return (
    <section id="skills" className="section" data-reveal>
      <div className="container section-grid">
        <div className="section-head">
          <span className="section-num">06</span>
          <div className="section-kicker">{t.kicker}</div>
        </div>
        <div className="section-body">
          <h2>{t.title}</h2>
          <div className="skills">
            {t.groups.map((group, i) => (
              <div className="skill-group" key={i}>
                <h3>{group.label}</h3>
                <ul>
                  {group.items.map((item, j) => {
                    const [name, level] = item.split(' – ');
                    return (
                      <li key={j}>
                        <span>{name}</span>
                        <span className="level">{level}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
