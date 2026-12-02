export default function Contacto() {
  return (
    <section id="contacto" className="section">
      <div className="container">
        <div className="section-title">Contacto</div>
        <h2>Hablemos</h2>
        <div className="contact-item">
          <strong>Email:</strong> <a href="mailto:tu@email.com">tu@email.com</a>
        </div>
        <div className="contact-item">
          <strong>Teléfono:</strong> <a href="tel:+41XXXXXXXXX">+41 XX XXX XX XX</a>
        </div>
        <div className="contact-item">
          <strong>WhatsApp:</strong>
          <a href="https://wa.me/41XXXXXXXXX?text=Hola,%20te%20escribo%20desde%20tu%20portfolio">
            Abrir WhatsApp
          </a>
        </div>
        <p className="contact-item">
          Ubicación: [ciudad, país]
        </p>
        <div className="hairline" />
      </div>
    </section>
  );
}
