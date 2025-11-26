import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

/**
 * Hook to access AuthContext
 * @throws Error if used outside AuthProvider
 */
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return context;
}
