import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <p className="footer-text">
        © 2026 Dashboard. Todos los derechos reservados.
      </p>
      <div className="footer-links">
        <a href="/privacy" className="footer-link">
          Política de Privacidad
        </a>
        <a href="/terms" className="footer-link">
          Términos de Servicio
        </a>
        <a href="/contact" className="footer-link">
          Contacto
        </a>
      </div>
    </footer>
  );
};

export default Footer;
