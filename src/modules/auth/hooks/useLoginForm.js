import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const initialData = { email: '', password: '' };
const initialErrors = { email: '', password: '' };
const initialTouched = { email: false, password: false };

const useLoginForm = () => {
  const [loginData, setLoginData] = useState(initialData);
  const [fieldErrors, setFieldErrors] = useState(initialErrors);
  const [touched, setTouched] = useState(initialTouched);
  const [submitError, setSubmitError] = useState('');
  const [alert, setAlert] = useState(null);
  const navigate = useNavigate();

  const validateField = (name, value) => {
    let error = '';

    if (name === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value) {
        error = 'El email es requerido';
      } else if (!emailRegex.test(value)) {
        error = 'El email no es válido';
      }
    }

    if (name === 'password') {
      if (!value) {
        error = 'La contraseña es requerida';
      } else if (value.length < 6) {
        error = 'La contraseña debe tener al menos 6 caracteres';
      }
    }

    return error;
  };

  const validateForm = () => {
    const errors = {};
    errors.email = validateField('email', loginData.email);
    errors.password = validateField('password', loginData.password);
    setFieldErrors(errors);
    return !errors.email && !errors.password;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginData((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const error = validateField(name, value);
      setFieldErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setFieldErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitError('');

    if (!validateForm()) {
      setAlert({ type: 'error', message: 'Por favor completa todos los campos correctamente' });
      return;
    }

    // Verificar credenciales en localStorage
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(
      (u) => u.email === loginData.email && u.password === loginData.password
    );

    if (!user) {
      setAlert({ type: 'error', message: 'Email o contraseña incorrectos' });
      return;
    }

    // Guardar datos de sesión
    localStorage.setItem('currentUser', JSON.stringify(user));
    setAlert({ type: 'success', message: 'Iniciando sesión...' });
    setTimeout(() => navigate('/welcome'), 500);
  };

  return {
    loginData,
    fieldErrors,
    touched,
    submitError,
    alert,
    setAlert,
    handleChange,
    handleBlur,
    handleSubmit,
  };
};

export default useLoginForm;
