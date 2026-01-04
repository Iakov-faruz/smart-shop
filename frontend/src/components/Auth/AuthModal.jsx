// src/components/Auth/AuthModal.jsx
import React from 'react';
import './AuthModal.css';

const AuthModal = ({ 
  isOpen, 
  onClose, 
  onSwitch, 
  title,
  subtitle,
  submitText,
  themeClass,
  fields
}) => {
  if (!isOpen) return null;

  return (
    <div className="auth-overlay" onClick={onClose}>
      <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
        <button className="auth-close" onClick={onClose}>&times;</button>
        <div className="auth-header">
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
        <form className="auth-form">
          {fields.map((field, i) => (
            <input
              key={i}
              type={field.type}
              placeholder={field.placeholder}
              required={field.required}
            />
          ))}
          <button type="submit" className={`auth-submit-btn ${themeClass}`}>
            {submitText}
          </button>
        </form>
        <div className="auth-footer">
          <span>{themeClass.includes('login') ? 'אין לך חשבון?' : 'כבר רשום?'}</span>
          <button className="switch-link" onClick={onSwitch}>
            {themeClass.includes('login') ? 'צור חשבון חדש' : 'התחבר כאן'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;