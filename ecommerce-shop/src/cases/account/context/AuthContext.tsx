import { createContext } from 'react';
import type { AuthContextType } from '../types/auth.types';

/**
 * Auth Context - Provides authentication state and methods
 * Create context with undefined default (will throw if used outside provider)
 */
export const AuthContext = createContext<AuthContextType | undefined>(undefined);
