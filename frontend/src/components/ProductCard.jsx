import React from 'react';
import { calculateDiscount } from '../utils/discountHelper'; // ייבוא הלוגיקה החדשה
import './ProductCard.css'; // וודא שקובץ ה-CSS מעודכן עם הסגנונות החדשים

/**
 * קומפוננטת כרטיס מוצר (ProductCard) משודרגת
 * כוללת חישוב הנחות אוטומטי לפי תאריך תפוגה ועיצוב UX של דחיפות.
 * לפי הדוקומנטציה של React, אנו מבצעים את החישוב בתוך ה-Render כדי להבטיח עדכניות.
 */
const ProductCard = ({ product, onAddToCart }) => {
  // הרצת האלגוריתם על נתוני המוצר מה-DB
  // שימי לב: השמות תואמים ל-original_price ו-ExpiryDate (יש לוודא הגעה מהשרת)
  const { discountPercent, finalPrice, daysLeft, isAvailable } = calculateDiscount(
    product.original_price, 
    product.ExpiryDate
  );

  return (
    <div className={`product-card ${!isAvailable ? 'expired' : ''}`}>
      
      {/* 1. תג הנחה דינמי (🔥) - מוצג רק אם יש הנחה והמוצר זמין */}
      {isAvailable && discountPercent > 0 && (
        <div className="discount-badge">
          🔥 {discountPercent}% הנחה
        </div>
      )}

      <div className="product-info">
        {/* שם המוצר */}
        <h3>{product.ProductName}</h3>

        {/* 2. תצוגת מחיר חכמה */}
        <div className="price-container">
          {discountPercent > 0 ? (
            <>
              <span className="original-price">₪{product.original_price}</span>
              <span className="discounted-price">₪{finalPrice}</span>
            </>
          ) : (
            <span className="regular-price">₪{product.original_price}</span>
          )}
        </div>

        {/* שם הקטגוריה */}
        <small className="category-tag">{product.CategoryName}</small>

        {/* 3. אינדיקטור דחיפות UX - מציג כמה ימים נשארו אם התאריך קרוב */}
        {isAvailable && daysLeft <= 4 && (
          <p className={`urgency-label day-${daysLeft}`}>
            {daysLeft === 1 ? "⚠️ הזדמנות אחרונה - פג מחר!" : `נותרו ${daysLeft} ימים למכירה`}
          </p>
        )}

        {/* הצגת מלאי או הודעת פג תוקף */}
        {isAvailable ? (
          <p className="stock">במלאי: {product.stock_qty}</p>
        ) : (
          <p className="error-msg">המוצר פג תוקף - לא למכירה</p>
        )}
      </div>

      {/* 4. כפתור הוספה לסל - נחסם אוטומטית אם פג תוקף */}
      <button
        className={`add-to-cart ${!isAvailable ? 'disabled' : ''}`}
        onClick={() => onAddToCart({ ...product, finalPrice })}
        disabled={!isAvailable}
      >
        {isAvailable ? 'הוסף לסל' : 'לא זמין'}
      </button>
    </div>
  );
};

export default ProductCard;