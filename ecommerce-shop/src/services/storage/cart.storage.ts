import type { CartItem } from '../../cases/checkout/types/cart.types';

/**
 * localStorage key for cart persistence
 * Namespaced to avoid conflicts with other applications
 */
const CART_KEY = '@ecommerce-store:cart';

/**
 * Cart storage service for localStorage persistence
 *
 * Strategy (from research.md RT-002):
 * - Sync on every cart mutation (immediate persistence)
 * - Parse/stringify with error handling
 * - Return empty array on parse errors (graceful degradation)
 */
export const CartStorage = {
  /**
   * Get cart items from localStorage
   * @returns Array of cart items, or empty array if not found/invalid
   */
  get(): CartItem[] {
    try {
      const stored = localStorage.getItem(CART_KEY);
      if (!stored) return [];

      const parsed = JSON.parse(stored);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.error('[CartStorage] Failed to parse cart from localStorage:', error);
      return [];
    }
  },

  /**
   * Save cart items to localStorage
   * @param items - Cart items to persist
   */
  set(items: CartItem[]): void {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch (error) {
      // Handle QuotaExceededError (localStorage full)
      if (error instanceof Error && error.name === 'QuotaExceededError') {
        console.error('[CartStorage] localStorage quota exceeded. Cart too large.');
        // TODO: Implement toast notification in UI layer
        // For now, just log - cart will work in-memory only
      } else {
        console.error('[CartStorage] Failed to save cart to localStorage:', error);
      }
    }
  },

  /**
   * Clear cart from localStorage
   */
  clear(): void {
    try {
      localStorage.removeItem(CART_KEY);
    } catch (error) {
      console.error('[CartStorage] Failed to clear cart from localStorage:', error);
    }
  },
};
