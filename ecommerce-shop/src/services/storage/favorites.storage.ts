/**
 * FavoritesStorage - localStorage abstraction for user favorites
 * 
 * Storage Key Pattern: ecommerce_favorites_${userId}
 * Value Type: string[] (array of product IDs)
 * 
 * Features:
 * - Error handling for QuotaExceededError
 * - Safe JSON parsing with fallback to empty array
 * - Type-safe localStorage operations
 */

const STORAGE_PREFIX = 'ecommerce_favorites_';

/**
 * Generate storage key for specific user
 */
function getKey(userId: string): string {
  return `${STORAGE_PREFIX}${userId}`;
}

/**
 * Favorites Storage Service
 */
export const FavoritesStorage = {
  /**
   * Load favorites from localStorage for specific user
   * @param userId Customer UUID
   * @returns Array of product IDs (empty array if none or error)
   */
  get(userId: string): string[] {
    try {
      const key = getKey(userId);
      const data = localStorage.getItem(key);
      
      if (!data) {
        return [];
      }
      
      const parsed = JSON.parse(data);
      
      // Validate it's an array
      if (!Array.isArray(parsed)) {
        console.warn('Invalid favorites data format, expected array');
        return [];
      }
      
      return parsed;
    } catch (error) {
      console.error('Error loading favorites from localStorage:', error);
      return [];
    }
  },

  /**
   * Save favorites to localStorage for specific user
   * @param userId Customer UUID
   * @param favorites Array of product IDs
   * @throws Error if QuotaExceededError occurs
   */
  set(userId: string, favorites: string[]): void {
    try {
      const key = getKey(userId);
      const data = JSON.stringify(favorites);
      localStorage.setItem(key, data);
    } catch (error) {
      // QuotaExceededError - localStorage is full
      if (error instanceof Error && error.name === 'QuotaExceededError') {
        throw new Error(
          'Não foi possível salvar favoritos. Armazenamento local está cheio. Remova alguns itens.'
        );
      }
      
      // Generic error
      throw new Error('Erro ao salvar favoritos');
    }
  },

  /**
   * Clear all favorites for specific user
   * @param userId Customer UUID
   */
  clear(userId: string): void {
    try {
      const key = getKey(userId);
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Error clearing favorites from localStorage:', error);
    }
  },
};
