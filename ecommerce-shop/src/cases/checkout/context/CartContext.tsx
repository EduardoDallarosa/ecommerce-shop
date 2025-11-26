import { createContext, useState, useEffect, type ReactNode } from 'react';
import type { Product } from '../../../types/api.types';
import type { CartItem, CartContextType } from '../types/cart.types';
import { CartStorage } from '../../../services/storage/cart.storage';

/**
 * Cart context for global cart state management
 * Provides cart state and mutation functions to all components
 */
const CartContext = createContext<CartContextType | undefined>(undefined);

interface CartProviderProps {
  children: ReactNode;
}

/**
 * Cart Provider component
 * Manages cart state with localStorage persistence
 *
 * State Management Strategy (from research.md RT-002):
 * - Initialize from localStorage on mount
 * - Sync to localStorage on every mutation (useEffect)
 * - Compute totals on every render (derived state)
 *
 * Validation Rules (from data-model.md):
 * - quantity: min 1, max 99
 * - No duplicate productIds (aggregate quantities instead)
 * - Active products only (enforced at add time, not render time)
 */
export function CartProvider({ children }: CartProviderProps) {
  // Initialize state from localStorage
  const [items, setItems] = useState<CartItem[]>(() => CartStorage.get());

  // Sync to localStorage whenever items change
  useEffect(() => {
    CartStorage.set(items);
  }, [items]);

  // Compute total items (sum of quantities)
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  // Compute total price (sum of subtotals)
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  /**
   * Add product to cart
   * If product already exists, increment quantity
   * Otherwise, add new cart item with quantity 1
   *
   * @param product - Product to add to cart
   */
  const addToCart = (product: Product): void => {
    setItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.productId === product.id);

      if (existingItem) {
        // Product already in cart - increment quantity (respecting max)
        return currentItems.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: Math.min(item.quantity + 1, 99) }
            : item
        );
      } else {
        // New product - add to cart with quantity 1
        const newItem: CartItem = {
          productId: product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
        };
        return [...currentItems, newItem];
      }
    });
  };

  /**
   * Update quantity of a cart item
   * If quantity is 0, remove item from cart
   *
   * @param productId - ID of product to update
   * @param quantity - New quantity (0-99)
   */
  const updateQuantity = (productId: string, quantity: number): void => {
    // Validate quantity bounds
    if (quantity < 0 || quantity > 99) {
      console.warn(`[CartContext] Invalid quantity: ${quantity}. Must be 0-99.`);
      return;
    }

    if (quantity === 0) {
      // Remove item if quantity is 0
      removeFromCart(productId);
      return;
    }

    setItems((currentItems) =>
      currentItems.map((item) =>
        item.productId === productId ? { ...item, quantity } : item
      )
    );
  };

  /**
   * Remove item from cart
   *
   * @param productId - ID of product to remove
   */
  const removeFromCart = (productId: string): void => {
    setItems((currentItems) => currentItems.filter((item) => item.productId !== productId));
  };

  /**
   * Clear all items from cart
   */
  const clearCart = (): void => {
    setItems([]);
  };

  const value: CartContextType = {
    items,
    totalItems,
    totalPrice,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// Export context separately for use in useCart hook
export { CartContext };
