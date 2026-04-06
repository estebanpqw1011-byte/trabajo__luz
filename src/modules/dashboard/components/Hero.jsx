import React from 'react';
import './Hero.css';

const Hero = ({ user, onUpdate }) => {
  return (
    <div className="hero-container">
      <h1 className="hero-title">¡Bienvenido, {user.username}!</h1>
      <p className="hero-subtitle">Aquí puedes administrar tu información</p>

      <div className="hero-info">
        <div className="hero-info-item">
          <span className="hero-info-label">Nombre de Usuario:</span>
          <span className="hero-info-value">{user.username}</span>
        </div>
        <div className="hero-info-item">
          <span className="hero-info-label">Email:</span>
          <span className="hero-info-value">{user.email}</span>
        </div>
        <div className="hero-info-item">
          <span className="hero-info-label">Miembro desde:</span>
          <span className="hero-info-value">
            {new Date(user.createdAt).toLocaleDateString('es-ES')}
          </span>
        </div>
      </div>

      <button onClick={onUpdate} className="update-button">
        Actualizar Información
      </button>
    </div>
  );
};

export default Hero;
