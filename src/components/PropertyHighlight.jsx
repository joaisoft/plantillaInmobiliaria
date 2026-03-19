import {
  FiMapPin,
  FiHome,
  FiDroplet,
  FiMaximize2,
  FiWind,
  FiShield,
  FiPhone,
} from "react-icons/fi";
import "../styles/properties.css";

function PropertyHighlight({ onOpenContactModal }) {
  return (
    <section className="property-highlight">
      <div className="property-highlight-container">
        <div className="highlight-left">
          <div className="highlight-main-image">
            <img
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80"
              alt="Villa exclusiva con piscina"
            />
          </div>

          <div className="highlight-summary">
            <h3>Villa Panorama</h3>
            <p className="highlight-price">€1.450.000</p>
            <p className="highlight-location">Marbella, Málaga</p>

            <div className="highlight-chips">
              <span>
                <FiHome /> 5 habitaciones
              </span>
              <span>
                <FiDroplet /> 4 baños
              </span>
              <span>
                <FiMaximize2 /> 420 m²
              </span>
            </div>
          </div>
        </div>

        <div className="highlight-right">
          <h2>Una residencia exclusiva pensada para vivir con amplitud</h2>

          <p className="highlight-meta">
            <FiMapPin /> Marbella, Málaga · En Venta
          </p>

          <p className="highlight-description">
            Diseño contemporáneo, espacios abiertos, acabados premium y una
            ubicación privilegiada para disfrutar de privacidad, luz natural y
            confort en cada detalle.
          </p>

          <div className="highlight-features">
            <span>Vista panorámica</span>
            <span>Piscina privada</span>
            <span>Terraza amplia</span>
          </div>

          <div className="highlight-gallery">
            <img
              src="https://images.unsplash.com/photo-1600585154084-4e5fe7c39198?auto=format&fit=crop&w=800&q=80"
              alt="Interior salón moderno"
            />
            <img
              src="https://images.unsplash.com/photo-1600047509358-9dc75507daeb?auto=format&fit=crop&w=800&q=80"
              alt="Dormitorio elegante"
            />
            <img
              src="https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=800&q=80"
              alt="Terraza exterior"
            />
          </div>

          <div className="highlight-extras">
            <span>
              <FiWind /> Aire acondicionado
            </span>
            <span>
              <FiDroplet /> Jacuzzi
            </span>
            <span>
              <FiShield /> Seguridad 24/7
            </span>
          </div>

          <div className="highlight-actions">
            <button
              className="dark-button"
              type="button"
              onClick={onOpenContactModal}
            >
              Enviar Mensaje
            </button>

            <a className="dark-button" href="tel:+34944123456">
              <FiPhone /> Llamar
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PropertyHighlight;