import "../styles/hero.css";

function SearchBar({ filters, setFilters }) {
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleReset = () => {
    setFilters({
      type: "",
      location: "",
      price: "",
    });
  };

  return (
    <section className="searchbar-section">
      <div className="searchbar-container">
        <div className="searchbar-field">
          <label>Tipo de propiedad</label>
          <select name="type" value={filters.type} onChange={handleChange}>
            <option value="">Todos</option>
            <option value="Casa">Casa</option>
            <option value="Apartamento">Apartamento</option>
            <option value="Villa">Villa</option>
            <option value="Departamento">Departamento</option>
          </select>
        </div>

        <div className="searchbar-field">
          <label>Ubicación</label>
          <select
            name="location"
            value={filters.location}
            onChange={handleChange}
          >
            <option value="">Todas</option>
            <option value="Madrid">Madrid</option>
            <option value="Barcelona">Barcelona</option>
            <option value="Valencia">Valencia</option>
            <option value="Bilbao">Bilbao</option>
            <option value="Marbella">Marbella</option>
          </select>
        </div>

        <div className="searchbar-field">
          <label>Precio</label>
          <select name="price" value={filters.price} onChange={handleChange}>
            <option value="">Cualquier precio</option>
            <option value="200000">Hasta 200.000 €</option>
            <option value="500000">Hasta 500.000 €</option>
            <option value="500001">Más de 500.000 €</option>
          </select>
        </div>

        <div className="searchbar-button">
          <a href="#propiedades">Buscar</a>
        </div>

        <div className="searchbar-reset">
          <button type="button" onClick={handleReset}>
            Resetear búsqueda
          </button>
        </div>
      </div>
    </section>
  );
}

export default SearchBar;