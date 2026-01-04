import React, { useState } from 'react';
import CategoryButtons from './CategoryButtons';
import SignIn from './Auth/SignIn';
import SignUp from './Auth/SignUp';
import './Header.css'; // חיבור לכפתורי ההרשמה והתחברות CSS

/**
 * Header מעודכן הכולל מערכת התחברות (Auth) וסל קניות.
 * לפי הצעת הפרויקט[cite: 82, 101], המערכת מבוססת ארכיטקטורת Client-Server ו-SPA.
 */
const Header = ({ 
  categories, 
  onSelectCategory, 
  selectedCategory, 
  cartCount, 
  onOpenCart 
}) => {
  // ניהול מצב עבור החלונות הקופצים (Modals)
  const [showSignIn, setShowSignIn] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);

  // פונקציה למעבר מהיר בין התחברות להרשמה בתוך הפופ-אפ
  const toggleAuth = () => {
    setShowSignIn(!showSignIn);
    setShowSignUp(!showSignUp);
  };

  return (
    <header className="app-header">
      <div className="header-top">
        
        {/* צד ימין - כפתורי התחברות והרשמה (חדש) */}
        <div className="auth-nav">
          <button className="auth-btn login" onClick={() => setShowSignIn(true)}>
            התחברות
          </button>
          <button className="auth-btn register" onClick={() => setShowSignUp(true)}>
            הרשמה
          </button>
        </div>

        <div className="logo">
          <h1>Smart Shop</h1>
        </div>

        {/* צד שמאל - כפתור סל מעוצב */}
        <div className="cart-container">
          <button className="cart-toggle-btn" onClick={onOpenCart}>
            <span className="cart-icon">🛒</span>
            <span className="cart-text">הסל שלי</span>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </div>
      </div>

      {/* ניווט קטגוריות */}
      <nav className="category-nav">
        <CategoryButtons 
          categories={categories} 
          onSelectCategory={onSelectCategory}
          selectedCategory={selectedCategory}
        />
      </nav>

      {/* רכיבי הפופ-אפ - מרונדרים רק כשהם פתוחים */}
      <SignIn 
        isOpen={showSignIn} 
        onClose={() => setShowSignIn(false)} 
        onSwitch={toggleAuth}
      />
      <SignUp 
        isOpen={showSignUp} 
        onClose={() => setShowSignUp(false)} 
        onSwitch={toggleAuth}
      />
    </header>
  );
};

export default Header;