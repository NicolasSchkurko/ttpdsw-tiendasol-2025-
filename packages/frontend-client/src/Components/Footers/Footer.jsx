import "./Footer.css";
import {
  FaInstagram,
  FaFacebook,
  FaTwitter,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer-model">
      <div className="footer-content">
        {/* Sección de marca */}
        <div className="footer-section brand">
          <h2>Tienda Sol ☀️</h2>
          <p>
            El mejor precio para las mejores marcas. Encontrá calidad, estilo y
            atención personalizada en un solo lugar.
          </p>
        </div>

        {/* Sección de enlaces rápidos */}
        <div className="footer-section links">
          <h4>Enlaces útiles</h4>
          <ul>
            <li>
              <a href="/about">Sobre nosotros</a>
            </li>
            <li>
              <a href="/products">Productos</a>
            </li>
            <li>
              <a href="/faq">Preguntas frecuentes</a>
            </li>
            <li>
              <a href="/contact">Contáctanos</a>
            </li>
          </ul>
        </div>

        {/* Sección de contacto */}
        <div className="footer-section contact">
          <h4>Contacto</h4>
          <p>
            <FaMapMarkerAlt /> Av. Siempre Viva 742, Buenos Aires
          </p>
          <p>
            <FaPhone /> +54 11 2345-6789
          </p>
          <p>
            <FaEnvelope /> contacto@tiendasol.com
          </p>
        </div>

        {/* Redes sociales */}
        <div className="footer-section social">
          <h4>Seguinos</h4>
          <div className="social-icons">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebook />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Tienda Sol. Todos los derechos
          reservados.
        </p>
        <p>Desarrollado con 💛 por el equipo de Tienda Sol</p>
      </div>
    </footer>
  );
};

export default Footer;
