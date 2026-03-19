import { FiShield, FiCreditCard, FiMapPin, FiClock } from "react-icons/fi";
import "../styles/properties.css";

function ServicesRow() {
  return (
    <section className="services-row" id="servicios">
      <div className="services-container">
        <article className="service-card">
          <div className="service-icon">
            <FiShield />
          </div>
          <h3>Asesoría Gratis</h3>
          <p>Te acompañamos en todo el proceso de compra o alquiler.</p>
        </article>

        <article className="service-card">
          <div className="service-icon">
            <FiCreditCard />
          </div>
          <h3>Financiamiento</h3>
          <p>Opciones adaptadas a tu presupuesto y perfil.</p>
        </article>

        <article className="service-card">
          <div className="service-icon">
            <FiMapPin />
          </div>
          <h3>Ubicaciones Premium</h3>
          <p>Seleccionamos propiedades en zonas estratégicas.</p>
        </article>

        <article className="service-card">
          <div className="service-icon">
            <FiClock />
          </div>
          <h3>Trámites Rápidos</h3>
          <p>Gestión ágil para que avances sin complicaciones.</p>
        </article>
      </div>
    </section>
  );
}

export default ServicesRow;