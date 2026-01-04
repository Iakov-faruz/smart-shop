// src/components/Auth/SignIn.jsx
import React from 'react';
import AuthModal from './AuthModal';

const SignIn = ({ isOpen, onClose, onSwitch }) => {
  return (
    <AuthModal
      isOpen={isOpen}
      onClose={onClose}
      onSwitch={onSwitch}
      mode="login"
      title="התחברות"
      subtitle="טוב לראות אותך שוב!"
      submitText="התחבר"
      themeClass="login-theme"
      fields={[
        { type: 'text', placeholder: 'שם משתמש או אימייל', required: true },
        { type: 'password', placeholder: 'סיסמה', required: true }
      ]}
    />
  );
};

export default SignIn;