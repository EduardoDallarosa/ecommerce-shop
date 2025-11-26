import { createContext } from 'react';
import type { FavoritesContextType } from '../types/favorites.types';

/**
 * Favorites Context - Provides favorites state and methods
 * Must be used inside FavoritesProvider
 */
export const FavoritesContext = createContext<FavoritesContextType | null>(null);
