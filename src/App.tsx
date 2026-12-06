import { useEffect, useState } from 'react';
import { content, type Lang } from './content';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Project from './components/Project';
import Chess from './components/Chess';
import Education from './components/Education';
import Skills from './components/Skills';
import Contacto from './components/Contacto';
import { useReveal } from './useReveal';

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'de';
  const saved = window.localStorage.getItem('lang');
  if (saved === 'de' || saved === 'en') return saved;
  const browser = navigator.language.slice(0, 2).toLowerCase();
  return browser === 'en' ? 'en' : 'de';
}

export default function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const t = content[lang];
  useReveal();

  useEffect(() => {
    window.localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <>
      <header className="header">
        <div className="container">
          <a href="#" className="brand">
            Pablo Antxia
          </a>
          <nav className="nav">
            <a href="#about">{t.nav.about}</a>
            <a href="#experience">{t.nav.experience}</a>
            <a href="#project">{t.nav.project}</a>
            <a href="#chess">{t.nav.chess}</a>
            <a href="#education">{t.nav.education}</a>
            <a href="#skills">{t.nav.skills}</a>
            <a href="#contact">{t.nav.contact}</a>
          </nav>
          <div className="lang-switch" role="group" aria-label="Language">
            <button
              type="button"
              className={lang === 'de' ? 'active' : ''}
              onClick={() => setLang('de')}
              aria-pressed={lang === 'de'}
            >
              DE
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              className={lang === 'en' ? 'active' : ''}
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      <main>
        <Hero t={t.hero} />
        <About t={t.about} />
        <Experience t={t.experience} />
        <Project t={t.project} />
        <Chess t={t.chess} />
        <Education t={t.education} />
        <Skills t={t.skills} />
        <Contacto t={t.contact} />
      </main>

      <footer className="footer">
        <div className="container">
          <span>Pablo Antxia · 2026</span>
          <span>Durango · ES</span>
        </div>
      </footer>
    </>
  );
}
