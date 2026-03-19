import { useState } from "react";
import { FiX, FiMapPin, FiHome, FiDroplet, FiMaximize2 } from "react-icons/fi";
import "../styles/properties.css";

function PropertyModal({ property, onClose }) {
  const [expandedImage, setExpandedImage] = useState(null);

  if (!property) return null;

  return (
    <>
      <div className="property-modal-overlay" onClick={onClose}>
        <div
          className="property-modal"
          onClick={(event) => event.stopPropagation()}
        >
          <button className="property-modal-close" onClick={onClose}>
            <FiX />
          </button>

          <div className="property-modal-gallery">
            {property.gallery.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`${property.title} ${index + 1}`}
                onClick={() => setExpandedImage(image)}
              />
            ))}
          </div>

          <div className="property-modal-content">
            <span className="property-modal-status">{property.status}</span>
            <h2>{property.title}</h2>
            <p className="property-modal-location">
              <FiMapPin /> {property.location}
            </p>

            <p className="property-modal-price">{property.price}</p>

            <div className="property-modal-info">
              <span>
                <FiHome /> {property.bedrooms} habitaciones
              </span>
              <span>
                <FiDroplet /> {property.bathrooms} baños
              </span>
              <span>
                <FiMaximize2 /> {property.area} m²
              </span>
            </div>

            <p className="property-modal-description">{property.description}</p>

            <div className="property-modal-extras">
              {property.extras.map((extra, index) => (
                <span key={index}>{extra}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {expandedImage && (
        <div
          className="image-lightbox-overlay"
          onClick={() => setExpandedImage(null)}
        >
          <div
            className="image-lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="image-lightbox-close"
              onClick={() => setExpandedImage(null)}
            >
              <FiX />
            </button>

            <img src={expandedImage} alt="Imagen ampliada de la propiedad" />
          </div>
        </div>
      )}
    </>
  );
}

export default PropertyModal;