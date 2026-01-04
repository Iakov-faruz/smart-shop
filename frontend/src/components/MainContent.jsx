import React from 'react';
import ProductCard from './ProductCard';

const MainContent = ({ products, onAddToCart }) => {
  return (
    <main className="product-grid">
      {products.map((product, index) => (
        <ProductCard
          // הגנה: משתמש ב-ProductID, אם אין אז ב-id, ואם אין אז באינדקס
          key={product.ProductID || product.id || index} 
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </main>
  );
};

export default MainContent;