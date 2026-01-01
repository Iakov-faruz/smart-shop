import React from 'react';
import CategoryButtons from './CategoryButtons';

const Header = ({ categories, onSelectCategory, selectedCategory }) => {
  return (
    <header className="app-header">
      <div className="logo">
        <h1>Smart Shop</h1>
      </div>
      <CategoryButtons 
        categories={categories} 
        onSelectCategory={onSelectCategory}
        selectedCategory={selectedCategory}
      />
    </header>
  );
};

export default Header;