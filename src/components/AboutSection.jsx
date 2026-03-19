import "../styles/properties.css";

function AboutSection() {
  return (
    <section className="about-section" id="nosotros">
      <div className="about-container">
        <span className="section-tag">Sobre Urbania</span>

        <h2 className="about-title">
          Transformamos la búsqueda de vivienda en una experiencia clara,
          moderna y personalizada.
        </h2>

        <p className="about-text">
          En Urbania seleccionamos propiedades con alto valor, ubicaciones
          estratégicas y una presentación cuidada para que encontrar tu próximo
          hogar sea un proceso ágil, visual y profesional.
        </p>
      </div>
    </section>
  );
}

export default AboutSection;