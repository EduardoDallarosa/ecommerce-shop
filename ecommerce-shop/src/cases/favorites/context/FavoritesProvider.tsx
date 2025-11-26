import { useState, useEffect, type ReactNode } from 'react';
import type { Product } from '../../../types/api.types';
import type { FavoritesContextType } from '../types/favorites.types';
import { FavoritesContext } from './FavoritesContext';
import { FavoritesStorage } from '../../../services/storage/favorites.storage';
import { productService } from '../../../services/api/product.service';
import { useAuth } from '../../account/hooks/useAuth';

interface FavoritesProviderProps {
  children: ReactNode;
}

/**
 * Favorites Provider - Manages user's favorite products
 * 
 * Features:
 * - Loads favorites from localStorage on mount
 * - Syncs favorites to localStorage on every change
 * - Cross-tab synchronization via storage event listener
 * - Requires user to be logged in (uses customerId from AuthContext)
 */
export function FavoritesProvider({ children }: FavoritesProviderProps) {
  const { customerId } = useAuth();
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  /**
   * Load favorites from localStorage on mount or when customerId changes
   */
  useEffect(() => {
    if (!customerId) {
      setFavorites([]);
      return;
    }

    const loadedFavorites = FavoritesStorage.get(customerId);
    setFavorites(loadedFavorites);
  }, [customerId]);

  /**
   * Sync favorites to localStorage on every change
   */
  useEffect(() => {
    if (!customerId || favorites.length === 0) {
      return;
    }

    try {
      FavoritesStorage.set(customerId, favorites);
    } catch (error) {
      // QuotaExceededError or other storage error
      console.error('Failed to sync favorites to localStorage:', error);
      
      if (error instanceof Error) {
        alert(error.message);
      }
    }
  }, [favorites, customerId]);

  /**
   * Cross-tab synchronization - listen to storage events
   */
  useEffect(() => {
    if (!customerId) return;

    const handleStorageChange = (event: StorageEvent) => {
      // Only respond to changes in our favorites key
      const expectedKey = `ecommerce_favorites_${customerId}`;
      
      if (event.key !== expectedKey) {
        return;
      }

      // Reload favorites from localStorage
      if (event.newValue) {
        try {
          const updatedFavorites = JSON.parse(event.newValue);
          if (Array.isArray(updatedFavorites)) {
            setFavorites(updatedFavorites);
          }
        } catch (error) {
          console.error('Failed to parse favorites from storage event:', error);
        }
      } else {
        // Key was removed (cleared)
        setFavorites([]);
      }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [customerId]);

  /**
   * Check if product is in favorites
   */
  function isFavorite(productId: string): boolean {
    return favorites.includes(productId);
  }

  /**
   * Toggle favorite status (add if not present, remove if present)
   */
  function toggleFavorite(productId: string): void {
    setFavorites((prev) => {
      if (prev.includes(productId)) {
        // Remove from favorites
        return prev.filter((id) => id !== productId);
      } else {
        // Add to favorites (avoid duplicates with Set-like behavior)
        return [...prev, productId];
      }
    });
  }

  /**
   * Explicitly remove product from favorites
   */
  function removeFavorite(productId: string): void {
    setFavorites((prev) => prev.filter((id) => id !== productId));
  }

  /**
   * Fetch full product data for all favorited products
   */
  async function getFavoriteProducts(): Promise<Product[]> {
    if (favorites.length === 0) {
      return [];
    }

    setIsLoading(true);

    try {
      // Fetch all favorite products in parallel
      const promises = favorites.map((productId) =>
        productService.fetchProduct(productId).catch((error) => {
          console.error(`Failed to fetch product ${productId}:`, error);
          return null; // Return null for failed fetches
        })
      );

      const results = await Promise.all(promises);

      // Filter out failed fetches (null values)
      const validProducts = results.filter((p): p is Product => p !== null);

      return validProducts;
    } catch (error) {
      console.error('Error fetching favorite products:', error);
      return [];
    } finally {
      setIsLoading(false);
    }
  }

  const value: FavoritesContextType = {
    favorites,
    isFavorite,
    toggleFavorite,
    removeFavorite,
    getFavoriteProducts,
    isLoading,
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}