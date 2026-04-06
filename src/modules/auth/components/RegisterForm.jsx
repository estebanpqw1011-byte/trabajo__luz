import React from 'react';
import useRegisterForm from '../hooks/useRegisterForm';
import Alert from '../../../shared/components/Alert';
import './Auth.css';
import Logo from '../../../shared/assets/Logo.webp';

const RegisterForm = ({ onToggleForm }) => {
  const {
    registerData,
    fieldErrors,
    touched,
    alert,
    setAlert,
    handleChange,
    handleBlur,
    handleSubmit,
  } = useRegisterForm();

  return (
    <>
      <Alert message={alert?.message} type={alert?.type} onClose={() => setAlert(null)} />
      <div className="login">
      <div className="login-container">
        <h2>
          Registrar <img src={Logo} width="80" alt="Logo" />
        </h2>
        <form onSubmit={handleSubmit}>
          <label htmlFor="username">Nombre de Usuario:</label>
          <input
            id="username"
            type="text"
            name="username"
            value={registerData.username}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Tu nombre de usuario"
          />
          {touched.username && fieldErrors.username && (
            <div className="error">{fieldErrors.username}</div>
          )}

          <label htmlFor="email">Email:</label>
          <input
            id="email"
            type="email"
            name="email"
            value={registerData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="tu@email.com"
          />
          {touched.email && fieldErrors.email && (
            <div className="error">{fieldErrors.email}</div>
          )}

          <label htmlFor="password">Contraseña:</label>
          <input
            id="password"
            type="password"
            name="password"
            value={registerData.password}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Mínimo 6 caracteres"
          />
          {touched.password && fieldErrors.password && (
            <div className="error">{fieldErrors.password}</div>
          )}

          <label htmlFor="confirmPassword">Confirmar Contraseña:</label>
          <input
            id="confirmPassword"
            type="password"
            name="confirmPassword"
            value={registerData.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Confirma tu contraseña"
          />
          {touched.confirmPassword && fieldErrors.confirmPassword && (
            <div className="error">{fieldErrors.confirmPassword}</div>
          )}

          <label htmlFor="dateOfBirth">Fecha de Nacimiento:</label>
          <input
            id="dateOfBirth"
            type="date"
            name="dateOfBirth"
            value={registerData.dateOfBirth}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {touched.dateOfBirth && fieldErrors.dateOfBirth && (
            <div className="error">{fieldErrors.dateOfBirth}</div>
          )}

          <button type="submit">Registrarse</button>
        </form>

        <div className="toggle-link">
          <p>
            ¿Ya tienes cuenta?{' '}
            <button type="button" onClick={onToggleForm} className="link-button">
              Inicia sesión aquí
            </button>
          </p>
        </div>
        </div>
      </div>
    </>
  );
};

export default RegisterForm;
