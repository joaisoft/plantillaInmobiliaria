import { useState } from "react";
import { FiPhone, FiMenu, FiX } from "react-icons/fi";
import "../styles/navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <div className="logo-badge">U</div>

        <div className="logo-text">
          <h2>Urbania</h2>
          <span>Inmobiliaria</span>
        </div>
      </div>

      <ul className={`navbar-menu ${menuOpen ? "active" : ""}`}>
        <li>
          <a href="#inicio" onClick={() => setMenuOpen(false)}>
            Inicio
          </a>
        </li>
        <li>
          <a href="#propiedades" onClick={() => setMenuOpen(false)}>
            Propiedades
          </a>
        </li>
        <li>
          <a href="#nosotros" onClick={() => setMenuOpen(false)}>
            Nosotros
          </a>
        </li>
        <li>
          <a href="#servicios" onClick={() => setMenuOpen(false)}>
            Servicios
          </a>
        </li>
        <li>
          <a href="#contacto" onClick={() => setMenuOpen(false)}>
            Contacto
          </a>
        </li>
      </ul>

      <div className="navbar-actions">
        <button
          className="menu-button"
          aria-label="Abrir menú"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
        <a className="phone-button" href="tel:+34944123456" aria-label="Llamar">
          <FiPhone />
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
