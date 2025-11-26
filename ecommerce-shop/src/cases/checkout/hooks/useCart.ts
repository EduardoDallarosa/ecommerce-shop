import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

/**
 * Custom hook to access cart context
 * Provides type-safe access to cart state and operations
 *
 * @throws Error if used outside CartProvider
 * @returns Cart context value with state and mutation functions
 *
 * @example
 * const { items, addToCart, totalPrice } = useCart();
 */
export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }

  return context;
}
