import { useMemo } from 'react';
import { useAuth } from '../../account/hooks/useAuth';
import { RatingsStorage } from '../../../services/storage/ratings.storage';
import type { ProductRating } from '../types/rating.types';

/**
 * useRatings - Hook to manage product ratings for current user
 * 
 * Features:
 * - Load user's ratings from localStorage
 * - Get current rating for a product
 * - Submit/update rating
 * - Auto-sync to localStorage
 * 
 * @param productId Product UUID
 * @returns Object with rating operations and state
 */
export function useRatings(productId: string) {
  const { customerId } = useAuth();

  /**
   * Load current rating from localStorage (computed on every render)
   */
  const currentRating = useMemo<ProductRating | null>(() => {
    if (!customerId) {
      return null;
    }

    const ratings = RatingsStorage.get(customerId);
    return ratings.find((r) => r.productId === productId) || null;
  }, [customerId, productId]);

  /**
   * Submit or update rating for the product
   * 
   * @param stars Rating value (1-5)
   * @param comment Optional comment (max 500 chars)
   * @throws Error if validation fails or storage quota exceeded
   */
  function submitRating(stars: number, comment: string = ''): void {
    if (!customerId) {
      throw new Error('Usuário não autenticado');
    }

    // Validation
    if (stars < 1 || stars > 5) {
      throw new Error('Avaliação deve ser entre 1 e 5 estrelas');
    }

    if (comment.length > 500) {
      throw new Error('Comentário deve ter no máximo 500 caracteres');
    }

    const now = new Date().toISOString();

    // Load current ratings
    const ratings = RatingsStorage.get(customerId);

    // Check if rating already exists
    const existingIndex = ratings.findIndex((r) => r.productId === productId);

    let updatedRatings: ProductRating[];

    if (existingIndex >= 0) {
      // Update existing rating
      updatedRatings = [...ratings];
      updatedRatings[existingIndex] = {
        productId,
        userId: customerId,
        stars,
        comment,
        createdAt: now, // Update timestamp
      };
    } else {
      // Create new rating
      const newRating: ProductRating = {
        productId,
        userId: customerId,
        stars,
        comment,
        createdAt: now,
      };
      updatedRatings = [...ratings, newRating];
    }

    // Save to localStorage (may throw QuotaExceededError)
    RatingsStorage.set(customerId, updatedRatings);
  }

  return {
    currentRating,
    submitRating,
  };
}
