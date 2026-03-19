import "../styles/hero.css";

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-content">
        <span className="hero-badge">Propiedades Exclusivas</span>

        <h1 className="hero-title">
          Encuentra la <span>Casa</span> de Tus Sueños
        </h1>

        <p className="hero-subtitle">
          Propiedades exclusivas en las mejores zonas de la ciudad, con diseño,
          confort y ubicación premium.
        </p>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"
          alt="Casa moderna de lujo"
        />
      </div>
    </section>
  );
}

export default Hero;