import React from 'react';

const CategoryButtons = ({ categories, onSelectCategory, selectedCategory }) => {
  // חילוץ שמות ייחודיים מתוך השדה CategoryName
  const uniqueNames = [...new Set(categories.map(c => c.CategoryName))];

  return (
    <nav className="category-nav">
      <button 
        key="all"
        className={selectedCategory === 'all' ? 'active' : ''} 
        onClick={() => onSelectCategory('all')}
      >
        הכל
      </button>
      {uniqueNames.map((name) => (
        <button 
          key={name} 
          className={selectedCategory === name ? 'active' : ''}
          onClick={() => onSelectCategory(name)}
        >
          {name}
        </button>
      ))}
    </nav>
  );
};

export default CategoryButtons;