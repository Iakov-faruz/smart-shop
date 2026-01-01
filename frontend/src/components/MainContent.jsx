import React from 'react';
import ProductCard from './ProductCard';

const MainContent = ({ products }) => {
  return (
    <main className="product-grid">
      {products.map((product) => (
        /* הוספת ה-key כאן היא הפתרון לשגיאה */
        /* השתמש ב-ProductID כפי שהגדרנו בשאילתת ה-SQL */
        <ProductCard key={product.ProductID || product.ProductName} product={product} />
      ))}
    </main>
  );
};

export default MainContent;