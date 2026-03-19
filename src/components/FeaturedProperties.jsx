import properties from "../data/properties";
import "../styles/properties.css";

function FeaturedProperties({ filters, setSelectedProperty }) {
  const filteredProperties = properties.filter((property) => {
    const matchesType =
      !filters.type ||
      property.type.toLowerCase() === filters.type.toLowerCase();

    const matchesLocation =
      !filters.location ||
      property.location.toLowerCase().includes(filters.location.toLowerCase());

    const numericPrice = Number(property.price.replace(/[^\d]/g, ""));

    const matchesPrice =
      !filters.price ||
      (filters.price === "200000" && numericPrice <= 200000) ||
      (filters.price === "500000" && numericPrice <= 500000) ||
      (filters.price === "500001" && numericPrice > 500000);

    return matchesType && matchesLocation && matchesPrice;
  });

  return (
    <section className="featured-properties" id="propiedades">
      <div className="featured-properties-header">
        <span className="section-tag">Selección Premium</span>
        <h2>Propiedades Destacadas</h2>
        <p>
          Descubre inmuebles exclusivos con ubicaciones estratégicas, diseño
          moderno y acabados de alta calidad.
        </p>
      </div>

      {filteredProperties.length > 0 ? (
        <div className="properties-grid">
          {filteredProperties.map((property) => (
            <article className="property-card" key={property.id}>
              <span className="property-status">{property.status}</span>

              <div className="property-image">
                <img src={property.image} alt={property.title} />
              </div>

              <div className="property-content">
                <h3>{property.title}</h3>
                <p className="property-location">{property.location}</p>

                <p className="property-details">
                  {property.bedrooms} habitaciones · {property.bathrooms} baños
                </p>

                <h4 className="property-price">{property.price}</h4>

                <button
                  className="property-button"
                  type="button"
                  onClick={() => setSelectedProperty(property)}
                >
                  Ver Detalles
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="no-results">
          <h3>No hemos encontrado propiedades con esos filtros</h3>
          <p>Prueba otra ubicación, tipo de inmueble o rango de precio.</p>
        </div>
      )}
    </section>
  );
}

export default FeaturedProperties;