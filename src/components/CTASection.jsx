import { useState } from "react";
import "../styles/footer.css";

function CTASection({
  isContactModalOpen,
  setIsContactModalOpen,
  contactSubject,
  onOpenGeneralContact,
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const modalTitle = contactSubject
    ? `Solicita información sobre ${contactSubject}`
    : "Solicita información";

  const modalText = contactSubject
    ? `Déjanos tus datos y te contactaremos con más información sobre ${contactSubject}.`
    : "Déjanos tus datos y te contactaremos para ayudarte a encontrar la propiedad ideal.";

  const messagePlaceholder = contactSubject
    ? `Quiero más información sobre ${contactSubject}`
    : "Cuéntanos qué tipo de propiedad estás buscando";

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsSubmitted(true);
  };

  const handleCloseModal = () => {
    setIsContactModalOpen(false);
    setIsSubmitted(false);
  };

  return (
    <>
      <section className="cta-section">
        <div className="cta-container">
          <div className="cta-content">
            <span className="cta-badge">Atención personalizada</span>
            <h2>¿Listo para Encontrar tu Propiedad Ideal?</h2>
            <p>
              Nuestro equipo te acompaña para descubrir opciones exclusivas,
              resolver dudas y ayudarte a tomar la mejor decisión.
            </p>

            <button
              className="cta-button"
              type="button"
              onClick={onOpenGeneralContact}
            >
              Contáctanos Ahora
            </button>
          </div>

          <div className="cta-image">
            <img
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80"
              alt="Llaves de una propiedad"
            />
          </div>
        </div>
      </section>

      {isContactModalOpen && (
        <div className="contact-modal-overlay" onClick={handleCloseModal}>
          <div
            className="contact-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="contact-modal-close"
              type="button"
              onClick={handleCloseModal}
            >
              ×
            </button>

            {!isSubmitted ? (
              <>
                <h2>{modalTitle}</h2>
                <p>{modalText}</p>

                <form className="contact-modal-form" onSubmit={handleSubmit}>
                  <div className="contact-form-group">
                    <label htmlFor="name">Nombre</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Tu nombre"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="contact-form-group">
                    <label htmlFor="email">Correo electrónico</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="tucorreo@ejemplo.com"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="contact-form-group">
                    <label htmlFor="phone">Teléfono</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+34 600 000 000"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="contact-form-group">
                    <label htmlFor="message">Mensaje</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      placeholder={messagePlaceholder}
                      value={formData.message}
                      onChange={handleChange}
                    ></textarea>
                  </div>

                  <button className="contact-form-submit" type="submit">
                    Enviar solicitud
                  </button>
                </form>
              </>
            ) : (
              <div className="contact-success">
                <h2>Solicitud enviada</h2>
                <p>
                  Hemos recibido tus datos correctamente. Te contactaremos lo
                  antes posible.
                </p>

                <button
                  className="contact-form-submit"
                  type="button"
                  onClick={handleCloseModal}
                >
                  Cerrar
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default CTASection;