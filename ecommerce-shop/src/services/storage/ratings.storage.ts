import type { ProductRating } from '../../cases/ratings/types/rating.types';

/**
 * RatingsStorage - localStorage abstraction for product ratings
 * 
 * Storage Key Pattern: ecommerce_ratings_${userId}
 * Value Type: ProductRating[] (array of rating objects)
 * 
 * Features:
 * - Error handling for QuotaExceededError
 * - Safe JSON parsing with fallback to empty array
 * - Cross-user aggregation support via getAll()
 */

const STORAGE_PREFIX = 'ecommerce_ratings_';

/**
 * Generate storage key for specific user
 */
function getKey(userId: string): string {
  return `${STORAGE_PREFIX}${userId}`;
}

/**
 * Ratings Storage Service
 */
export const RatingsStorage = {
  /**
   * Load ratings from localStorage for specific user
   * @param userId Customer UUID
   * @returns Array of ProductRating objects (empty array if none or error)
   */
  get(userId: string): ProductRating[] {
    try {
      const key = getKey(userId);
      const data = localStorage.getItem(key);
      
      if (!data) {
        return [];
      }
      
      const parsed = JSON.parse(data);
      
      // Validate it's an array
      if (!Array.isArray(parsed)) {
        console.warn('Invalid ratings data format, expected array');
        return [];
      }
      
      return parsed;
    } catch (error) {
      console.error('Error loading ratings from localStorage:', error);
      return [];
    }
  },

  /**
   * Save ratings to localStorage for specific user
   * @param userId Customer UUID
   * @param ratings Array of ProductRating objects
   * @throws Error if QuotaExceededError occurs
   */
  set(userId: string, ratings: ProductRating[]): void {
    try {
      const key = getKey(userId);
      const data = JSON.stringify(ratings);
      localStorage.setItem(key, data);
    } catch (error) {
      // QuotaExceededError - localStorage is full
      if (error instanceof Error && error.name === 'QuotaExceededError') {
        throw new Error(
          'Não foi possível salvar avaliação. Armazenamento local está cheio.'
        );
      }
      
      // Generic error
      throw new Error('Erro ao salvar avaliação');
    }
  },

  /**
   * Load ALL ratings from ALL users (for aggregation)
   * Iterates over all ecommerce_ratings_* keys
   * @returns Flattened array of all ProductRating objects
   */
  getAll(): ProductRating[] {
    const allRatings: ProductRating[] = [];
    
    try {
      // Iterate over all localStorage keys
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        
        if (!key || !key.startsWith(STORAGE_PREFIX)) {
          continue;
        }
        
        try {
          const data = localStorage.getItem(key);
          if (!data) continue;
          
          const userRatings: ProductRating[] = JSON.parse(data);
          
          if (Array.isArray(userRatings)) {
            allRatings.push(...userRatings);
          }
        } catch (parseError) {
          // Skip corrupted keys
          console.warn(`Failed to parse ratings from key ${key}:`, parseError);
        }
      }
      
      return allRatings;
    } catch (error) {
      console.error('Error loading all ratings from localStorage:', error);
      return [];
    }
  },
};
