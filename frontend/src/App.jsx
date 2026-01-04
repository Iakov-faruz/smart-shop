import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import MainContent from './components/MainContent';
import Cart from './components/Cart';
import { getAllCategoriesWithProducts } from './api/get_all_categories_with_products';
import './App.css';

function App() {
  // ====== נתוני מוצרים וסינון ======
  const [allData, setAllData] = useState([]); // כל הנתונים מה-DB
  const [filteredProducts, setFilteredProducts] = useState([]); // מה שמוצג על המסך
  const [selectedCategory, setSelectedCategory] = useState('all'); // קטגוריה נבחרת
  const [loading, setLoading] = useState(true); // מצב טעינה

  // ====== ניהול סל הקניות ======
  // 1. אתחול הסל - קורא מה-LocalStorage אם קיים, אחרת מתחיל מערך ריק
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('smart_shop_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false); // האם להציג את הסיידבר

  // 2. שמירה אוטומטית - בכל פעם שהסל משתנה, נשמור אותו ב-LocalStorage
  useEffect(() => {
    localStorage.setItem('smart_shop_cart', JSON.stringify(cart));
  }, [cart]); // ה-Hook ירוץ בכל פעם שמערך ה-cart מתעדכן

  // ====== טעינת נתונים מהשרת ======
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const data = await getAllCategoriesWithProducts(); // קריאה ל-API
        setAllData(data);              // שמירת כל הנתונים
        setFilteredProducts(data);     // הצגת כל הנתונים בהתחלה
      } catch (err) {
        console.error("שגיאה בטעינת הנתונים:", err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // ====== פונקציית סינון לפי קטגוריה ======
  const handleCategorySelect = (categoryName) => {
    setSelectedCategory(categoryName);
    if (categoryName === 'all') {
      setFilteredProducts(allData);
    } else {
      const filtered = allData.filter(item => item.CategoryName === categoryName);
      setFilteredProducts(filtered);
    }
  };

  // פונקציית עזר לזיהוי ה-ID של המוצר (מכסה ProductID או id)
  const getProdID = (p) => p.ProductID || p.id;

  // ====== פונקציות תפעול הסל ======

  // הוספת מוצר לסל
  const handleAddToCart = (product) => {
    const pID = getProdID(product);
    setCart(prev => {
      // מחפשים אם המוצר כבר קיים בסל
      const exists = prev.find(item => getProdID(item) === pID);

      if (exists) {
        // אם קיים - מעדכנים כמות
        return prev.map(item =>
          getProdID(item) === pID
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      // אם חדש - מוסיפים עם כמות 1
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  // עדכון כמות של מוצר בסל
  const updateQuantity = (id, amount) => {
    setCart(prev => prev.map(item => {
      if (getProdID(item) === id) {
        const newQty = item.quantity + amount;
        return { ...item, quantity: newQty > 0 ? newQty : 1 };
      }
      return item;
    }));
  };

  // הסרת מוצר מהסל
  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => getProdID(item) !== id));
  };

  // ניקוי כל הסל
  const clearCart = () => {
    if (window.confirm("האם לרוקן את כל הסל?")) {
      setCart([]);
    }
  };

  // ====== מצב טעינה ======
  if (loading) return <div className="loader">טוען נתונים מהשרת...</div>;

  // ====== מבנה האפליקציה ======
  return (
    <div className="app-container">
      <Header
        categories={allData}
        onSelectCategory={handleCategorySelect}
        selectedCategory={selectedCategory}
        cartCount={cart.reduce((sum, i) => sum + i.quantity, 0)} // סה"כ פריטים בסל
        onOpenCart={() => setIsCartOpen(true)}
      />

      <MainContent
        products={filteredProducts}
        onAddToCart={handleAddToCart}
      />

      {isCartOpen && (
        <Cart
          cartItems={cart}
          onClose={() => setIsCartOpen(false)}
          onRemove={removeFromCart}
          onUpdateQuantity={updateQuantity}
          onClearCart={clearCart}
        />
      )}
    </div>
  );
}

export default App;