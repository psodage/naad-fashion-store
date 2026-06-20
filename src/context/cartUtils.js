const CART_STORAGE_KEY = 'slick-cart';

export function loadCartFromStorage() {
  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function saveCartToStorage(items) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
}

export function createCartItem(product) {
  return {
    id: product.id,
    name: product.name,
    price: product.price,
    image: product.image ?? null,
    quantity: 1,
  };
}

export function getCartTotals(items) {
  return items.reduce(
    (totals, item) => ({
      totalItems: totals.totalItems + item.quantity,
      totalPrice: totals.totalPrice + item.price * item.quantity,
    }),
    { totalItems: 0, totalPrice: 0 }
  );
}
