import { FiInstagram, FiFacebook, FiYoutube } from "react-icons/fi";
import "../styles/footer.css";

function Footer() {
  return (
    <footer className="site-footer" id="contacto">
      <div className="footer-container">
        <div className="footer-social">
          <a href="#" aria-label="Instagram">
            <FiInstagram />
          </a>
          <a href="#" aria-label="Facebook">
            <FiFacebook />
          </a>
          <a href="#" aria-label="YouTube">
            <FiYoutube />
          </a>
        </div>

        <p>© 2026 Urbania Inmobiliaria | Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;