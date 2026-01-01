import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import MainContent from './components/MainContent';
import { getAllCategoriesWithProducts } from './api/get_all_categories_with_products';
import './App.css';

function App() {
  const [allData, setAllData] = useState([]); // כאן נשמור את הרשימה המלאה מהשרת
  const [filteredProducts, setFilteredProducts] = useState([]); // מה שמוצג בפועל
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        // מביא את הנתונים מהנתיב המאוחד שכולל הכל
        const data = await getAllCategoriesWithProducts();
        setAllData(data);
        setFilteredProducts(data); // בטעינה ראשונית - כולם מוצגים
      } catch (err) {
        console.error("Error loading data:", err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // פונקציה לניהול הסינון - תופעל בלחיצה על כפתור ב-Header
  const handleCategorySelect = (categoryName) => {
    setSelectedCategory(categoryName);
    
    if (categoryName === 'all') {
      setFilteredProducts(allData); // מחזיר את כל המוצרים
    } else {
      // מסנן את הרשימה המלאה לפי שם הקטגוריה
      const filtered = allData.filter(item => item.CategoryName === categoryName);
      setFilteredProducts(filtered);
    }
  };

  if (loading) return <div className="loader">Loading Smart Shop...</div>;

  return (
    <div className="app-container">
      <Header 
        categories={allData} // מעביר את כל הנתונים כדי ש-Header יוכל לחלץ שמות קטגוריות
        onSelectCategory={handleCategorySelect}
        selectedCategory={selectedCategory}
      />
      <MainContent products={filteredProducts} />
    </div>
  );
}

export default App;