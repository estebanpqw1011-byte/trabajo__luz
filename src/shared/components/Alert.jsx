import React, { useState, useEffect } from 'react';
import './Alert.css';

const Alert = ({ message, type = 'error', onClose, autoClose = 4000 }) => {
  const [isVisible, setIsVisible] = useState(!!message);

  useEffect(() => {
    if (!message) {
      setIsVisible(false);
      return;
    }

    setIsVisible(true);

    if (autoClose) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        if (onClose) onClose();
      }, autoClose);

      return () => clearTimeout(timer);
    }
  }, [message, autoClose, onClose]);

  if (!isVisible) return null;

  return (
    <div className={`alert alert-${type}`}>
      <div className="alert-content">
        <span className="alert-icon">
          {type === 'error' && '✕'}
          {type === 'warning' && '⚠'}
          {type === 'success' && '✓'}
        </span>
        <span className="alert-message">{message}</span>
        <button
          className="alert-close"
          onClick={() => {
            setIsVisible(false);
            if (onClose) onClose();
          }}
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default Alert;
