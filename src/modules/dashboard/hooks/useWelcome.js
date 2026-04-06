import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const useWelcome = () => {
  const [user, setUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    // Verificar si el usuario está autenticado
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) {
      navigate('/login');
      return;
    }
    setUser(currentUser);
    setFormData(currentUser);
  }, [navigate]);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/login');
  };

  const handleUpdateUser = (updatedUser) => {
    setUser(updatedUser);
    setFormData(updatedUser);
  };

  return {
    user,
    isModalOpen,
    formData,
    handleLogout,
    openModal,
    closeModal,
    handleUpdateUser,
  };
};

export default useWelcome;
