import React from 'react';

/**
 * קומפוננטת סל הקניות (Cart)
 * מציגה את המוצרים שנבחרו, מאפשרת עדכון כמויות, מחיקה וריקון כללי.
 */
const Cart = ({ cartItems, onRemove, onClose, onUpdateQuantity, onClearCart }) => {
  
  // פונקציית עזר לזיהוי ה-ID (למניעת שגיאות אם ה-API מחזיר שמות שונים)
  const getItemID = (item) => item.ProductID || item.id;

  // חישוב הסכום הכולל של כל הסל (מחיר * כמות)
  const total = cartItems.reduce((sum, item) => sum + (item.original_price * item.quantity), 0);

  return (
    // Overlay - הרקע הכהה. לחיצה עליו תסגור את הסל.
    <div className="cart-overlay" onClick={onClose}>
      
      {/* Sidebar - התפריט הצידי. stopPropagation מונע מהסל להיסגר כשלוחצים בתוכו */}
      <div className="cart-sidebar" onClick={(e) => e.stopPropagation()}>
        
        {/* כותרת הסל */}
        <div className="cart-header">
          <h2>סל הקניות שלי</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>

        {/* תוכן הסל - רשימת המוצרים */}
        <div className="cart-content">
          {cartItems.length === 0 ? (
            <div className="empty-cart-container">
              <p className="empty-cart-msg">הסל ריק... הגיע הזמן לקנות משהו! 🛒</p>
            </div>
          ) : (
            <div className="cart-items-list">
              {cartItems.map((item) => (
                <div key={getItemID(item)} className="cart-item">
                  
                  {/* פרטי המוצר */}
                  <div className="cart-item-details">
                    <h4 className="item-name">{item.ProductName}</h4>
                    <p className="item-category">{item.CategoryName}</p>
                    <div className="item-pricing">
                      <span className="unit-price">₪{item.original_price} ליחידה</span>
                      <span className="total-item-price">
                        סה"כ: ₪{(item.original_price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* בקרת כמות + כפתור מחיקה */}
                  <div className="cart-item-actions">
                    <div className="qty-picker">
                      <button onClick={() => onUpdateQuantity(getItemID(item), -1)}>-</button>
                      <span className="qty-num">{item.quantity}</span>
                      <button onClick={() => onUpdateQuantity(getItemID(item), 1)}>+</button>
                    </div>
                    <button className="delete-btn" title="הסר מוצר" onClick={() => onRemove(getItemID(item))}>
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* סיכום כספי וכפתורי פעולה */}
        <div className="cart-footer">
          <div className="cart-total">
            <span>סה"כ לתשלום:</span>
            <span>₪{total.toFixed(2)}</span>
          </div>
          
          <div className="cart-actions">
            <button 
              className="checkout-btn" 
              disabled={cartItems.length === 0} 
              onClick={() => alert('מבצע רכישה סופית...')}
            >
              בצע הזמנה
            </button>
            
            {cartItems.length > 0 && (
              <button className="clear-cart-btn" onClick={onClearCart}>
                רוקן סל 🗑️
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;