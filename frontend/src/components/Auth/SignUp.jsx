// src/components/Auth/SignUp.jsx
import React from 'react';
import AuthModal from './AuthModal';

const SignUp = ({ isOpen, onClose, onSwitch }) => {
  return (
    <AuthModal
      isOpen={isOpen}
      onClose={onClose}
      onSwitch={onSwitch}
      mode="signup"
      title="הרשמה"
      subtitle="הצטרפו לקהילת הלקוחות שלנו"
      submitText="צור חשבון"
      themeClass="signup-theme"
      fields={[
        { type: 'text', placeholder: 'שם משתמש', required: true },
        { type: 'email', placeholder: 'אימייל', required: true },
        { type: 'password', placeholder: 'סיסמה', required: true }
      ]}
    />
  );
};

export default SignUp;