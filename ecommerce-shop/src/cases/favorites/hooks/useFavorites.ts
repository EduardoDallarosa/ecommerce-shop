import { useContext } from 'react';
import { FavoritesContext } from '../context/FavoritesContext';

/**
 * useFavorites - Hook to access Favorites context
 * 
 * @throws Error if used outside FavoritesProvider
 * @returns FavoritesContextType
 */
export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error('useFavorites must be used within FavoritesProvider');
  }

  return context;
}
