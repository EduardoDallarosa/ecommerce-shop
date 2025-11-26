import type { Product } from '../../../types/api.types';

/**
 * Cart item with denormalized product data
 * Stored in localStorage to preserve cart state across sessions
 *
 * Denormalization rationale:
 * - name and price are snapshots from when product was added
 * - Allows cart to display even if product is deleted/deactivated later
 * - Preserves price at time of addition (prevents surprise price changes)
 */
export interface CartItem {
  productId: string; // UUID reference to Product
  name: string; // Denormalized from Product.name
  price: number; // Denormalized from Product.price
  quantity: number; // Min: 1, Max: 99
  // subtotal computed as price * quantity
}

/**
 * Cart state with computed totals
 */
export interface CartState {
  items: CartItem[];
  totalItems: number; // Sum of all item quantities
  totalPrice: number; // Sum of all item subtotals
}

/**
 * Cart context value type
 * Provides cart state and mutation functions
 */
export interface CartContextType extends CartState {
  addToCart: (product: Product) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
}
