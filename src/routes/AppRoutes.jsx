import React, { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import LoginForm from '../modules/auth/components/LoginForm';
import RegisterForm from '../modules/auth/components/RegisterForm';
import WelcomePage from '../modules/dashboard/Pages/WelcomePage';

const AppRoutes = () => {
  const [isLogin, setIsLogin] = useState(true);

  const toggleForm = () => {
    setIsLogin(!isLogin);
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          isLogin ? (
            <LoginForm onToggleForm={toggleForm} />
          ) : (
            <RegisterForm onToggleForm={toggleForm} />
          )
        }
      />
      <Route
        path="/login"
        element={
          isLogin ? (
            <LoginForm onToggleForm={toggleForm} />
          ) : (
            <RegisterForm onToggleForm={toggleForm} />
          )
        }
      />
      <Route
        path="/register"
        element={
          isLogin ? (
            <LoginForm onToggleForm={toggleForm} />
          ) : (
            <RegisterForm onToggleForm={toggleForm} />
          )
        }
      />
      <Route path="/welcome" element={<WelcomePage />} />
    </Routes>
  );
};

export default AppRoutes;
