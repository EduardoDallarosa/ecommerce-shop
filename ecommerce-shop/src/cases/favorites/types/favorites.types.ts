import type { Product } from '../../../types/api.types';

/**
 * Favorites Context Type - Manages user's favorite products
 * 
 * Features:
 * - Track favorite product IDs
 * - Add/remove/toggle favorites
 * - Fetch full product data for favorited items
 * - Cross-tab synchronization via storage event
 */
export interface FavoritesContextType {
  /**
   * Array of favorited product IDs for current user
   */
  favorites: string[];

  /**
   * Check if product is in favorites
   * @param productId Product UUID
   * @returns true if favorited, false otherwise
   */
  isFavorite: (productId: string) => boolean;

  /**
   * Toggle favorite status (add if not present, remove if present)
   * @param productId Product UUID
   */
  toggleFavorite: (productId: string) => void;

  /**
   * Explicitly remove product from favorites
   * @param productId Product UUID
   */
  removeFavorite: (productId: string) => void;

  /**
   * Fetch full product data for all favorited products
   * @returns Promise resolving to array of Product entities
   */
  getFavoriteProducts: () => Promise<Product[]>;

  /**
   * Loading state when fetching favorite products
   */
  isLoading: boolean;
}
