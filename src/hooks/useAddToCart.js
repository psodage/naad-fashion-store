import { useCallback } from 'react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export function useAddToCart() {
  const { addToCart } = useCart();
  const { showToast } = useToast();

  return useCallback(
    (product) => {
      addToCart(product);
      showToast({
        message: `${product.name} added to cart`,
        action: { label: 'View cart', to: '/cart' },
      });
    },
    [addToCart, showToast]
  );
}
