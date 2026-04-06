import React from 'react';
import useLoginForm from '../hooks/useLoginForm';
import Alert from '../../../shared/components/Alert';
import './Auth.css';
import Logo from '../../../shared/assets/Logo.webp';

const LoginForm = ({ onToggleForm }) => {
const {
    loginData,
    fieldErrors,
    touched,
    alert,
    setAlert,
    handleChange,
    handleBlur,
    handleSubmit,
  } = useLoginForm();

  return (
    <>
      <Alert message={alert?.message} type={alert?.type} onClose={() => setAlert(null)} />
      <div className="login">
    <div className="login-container">
        <h2>
        Login <img src={Logo} width="80" alt="Logo" />
        </h2>

        <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email:</label>
        <input
            id="email"
            type="email"
            name="email"
            value={loginData.email}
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
            value={loginData.password}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Ingresa tu contraseña"
        />
        {touched.password && fieldErrors.password && (
            <div className="error">{fieldErrors.password}</div>
        )}

        <button type="submit">Iniciar Sesión</button>
        </form>

        <div className="toggle-link">
        <p>
            ¿No tienes cuenta?{' '}
            <button type="button" onClick={onToggleForm} className="link-button">
        Regístrate aquí
            </button>
        </p>
        </div>
        </div>
      </div>
    </>
  );
};

export default LoginForm;
