import Hero from './components/Hero';
import About from './components/About';
import DronesPracticas from './components/DronesPracticas';
import Proyectos from './components/Proyectos';
import Contacto from './components/Contacto';
import FooterBar from './components/FooterBar';

export default function App() {
  return (
    <>
      <header className="header">
        <div className="container">
          <a href="#" style={{ textDecoration: 'none', color: 'inherit', fontWeight: 600, fontSize: '14px' }}>
            [Tu Nombre]
          </a>
          <nav className="nav">
            <a href="#sobre">Sobre mí</a>
            <a href="#drones">Prácticas drones</a>
            <a href="#proyectos">Proyectos</a>
            <a href="#contacto">Contacto</a>
          </nav>
        </div>
      </header>

      <Hero />
      <About />
      <DronesPracticas />
      <Proyectos />
      <Contacto />

      <FooterBar />
    </>
  );
}
