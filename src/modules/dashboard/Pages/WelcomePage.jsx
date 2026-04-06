import React from 'react';
import useWelcome from '../hooks/useWelcome';
import UpdateForm from '../components/UpdateForm';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Footer from '../components/Footer';

const WelcomePage = () => {
  const {
    user,
    isModalOpen,
    handleLogout,
    openModal,
    closeModal,
    handleUpdateUser,
  } = useWelcome();

  if (!user) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Cargando...</div>;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar username={user.username} onLogout={handleLogout} />
      <main style={{ flex: 1, backgroundColor: '#f0f2f5' }}>
        <Hero user={user} onUpdate={openModal} />
      </main>
      <Footer />
      <UpdateForm
        isOpen={isModalOpen}
        onClose={closeModal}
        user={user}
        onUpdate={handleUpdateUser}
      />
    </div>
  );
};

export default WelcomePage;
