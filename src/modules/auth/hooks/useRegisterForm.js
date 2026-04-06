import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const initialData = {
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
  dateOfBirth: '',
};
const initialErrors = {
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
  dateOfBirth: '',
};
const initialTouched = {
  username: false,
  email: false,
  password: false,
  confirmPassword: false,
  dateOfBirth: false,
};

const useRegisterForm = () => {
  const [registerData, setRegisterData] = useState(initialData);
  const [fieldErrors, setFieldErrors] = useState(initialErrors);
  const [touched, setTouched] = useState(initialTouched);
  const [submitError, setSubmitError] = useState('');
  const [alert, setAlert] = useState(null);
  const navigate = useNavigate();

  const validateField = (name, value) => {
    let error = '';

    if (name === 'username') {
      if (!value) {
        error = 'El nombre de usuario es requerido';
      } else if (value.length < 3) {
        error = 'El nombre de usuario debe tener al menos 3 caracteres';
      }
    }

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

    if (name === 'confirmPassword') {
      if (!value) {
        error = 'La confirmación de contraseña es requerida';
      } else if (value !== registerData.password) {
        error = 'Las contraseñas no coinciden';
      }
    }

    if (name === 'dateOfBirth') {
      if (!value) {
        error = 'La fecha de nacimiento es requerida';
      } else {
        const birthDate = new Date(value);
        const today = new Date();
        const age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
          age--;
        }
        
        if (age < 18) {
          error = 'Debes tener al menos 18 años';
        }
      }
    }

    return error;
  };

  const validateForm = () => {
    const errors = {};
    errors.username = validateField('username', registerData.username);
    errors.email = validateField('email', registerData.email);
    errors.password = validateField('password', registerData.password);
    errors.confirmPassword = validateField(
      'confirmPassword',
      registerData.confirmPassword
    );
    errors.dateOfBirth = validateField('dateOfBirth', registerData.dateOfBirth);
    setFieldErrors(errors);
    return (
      !errors.username &&
      !errors.email &&
      !errors.password &&
      !errors.confirmPassword &&
      !errors.dateOfBirth
    );
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setRegisterData((prev) => ({ ...prev, [name]: value }));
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

    // Verificar si el email ya existe
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const emailExists = users.some((u) => u.email === registerData.email);

    if (emailExists) {
      setAlert({ type: 'error', message: 'El email ya está registrado' });
      return;
    }

    // Crear nuevo usuario
    const newUser = {
      id: Date.now(),
      username: registerData.username,
      email: registerData.email,
      password: registerData.password,
      dateOfBirth: registerData.dateOfBirth,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    setAlert({ type: 'success', message: 'Registro exitoso. Iniciando sesión...' });
    setTimeout(() => navigate('/welcome'), 500);
  };

  return {
    registerData,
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

export default useRegisterForm;
