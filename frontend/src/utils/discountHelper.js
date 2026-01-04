/**
 * מחשב הנחה לפי ימים שנותרו לתפוגה לפי הדרישות:
 * 4 ימים: 10%, 3 ימים: 20%, 2 ימים: 30%, יום 1: 40%
 */
export const calculateDiscount = (originalPrice, expiryDate) => {
  if (!expiryDate) return { discountPercent: 0, finalPrice: originalPrice, isAvailable: true };

  const today = new Date();
  today.setHours(0, 0, 0, 0); // נרמול שעות למניעת בעיות Timezone 
  
  const expiry = new Date(expiryDate);
  expiry.setHours(0, 0, 0, 0);

  const diffTime = expiry - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  let discountPercent = 0;
  let isAvailable = true;

  if (diffDays < 0) {
    isAvailable = false; // פג תוקף [cite: 71]
  } else if (diffDays === 1) {
    discountPercent = 40;
  } else if (diffDays === 2) {
    discountPercent = 30;
  } else if (diffDays === 3) {
    discountPercent = 20;
  } else if (diffDays === 4) {
    discountPercent = 10;
  }

  const finalPrice = originalPrice * (1 - discountPercent / 100);

  return {
    discountPercent,
    finalPrice: Number(finalPrice.toFixed(2)),
    daysLeft: diffDays,
    isAvailable
  };
};