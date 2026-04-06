import React from 'react';
import Logo from '../../../shared/assets/Logo.webp';
import './Navbar.css';

const Navbar = ({ username, onLogout }) => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <img src={Logo} alt="Logo" className="navbar-logo" />
        <span className="navbar-title">Dashboard</span>
      </div>
      <div className="navbar-actions">
        <div className="navbar-user">Bienvenido, <strong>{username}</strong></div>
        <button className="navbar-logout-btn" onClick={onLogout}>
          Cerrar Sesión
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
