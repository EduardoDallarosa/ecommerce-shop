import { Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useFavorites } from '../hooks/useFavorites';
import { useAuth } from '../../account/hooks/useAuth';
import { cn } from '../../../lib/utils';

interface FavoriteButtonProps {
  /**
   * Product UUID to favorite/unfavorite
   */
  productId: string;

  /**
   * Button size variant
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg';

  /**
   * Show text label ("Favoritar" / "Remover dos Favoritos")
   * @default false
   */
  showLabel?: boolean;
}

/**
 * FavoriteButton - Toggle product favorite status
 * 
 * Features:
 * - Heart icon (filled when favorited, outlined when not)
 * - Redirects to /login if user not logged in
 * - Handles QuotaExceededError gracefully
 * - Size variants (sm, md, lg)
 * - Optional text label
 */
export function FavoriteButton({ 
  productId, 
  size = 'md', 
  showLabel = false 
}: FavoriteButtonProps) {
  const { customerId } = useAuth();
  const { isFavorite, toggleFavorite } = useFavorites();
  const navigate = useNavigate();

  const favorited = isFavorite(productId);

  /**
   * Handle favorite toggle
   */
  function handleClick(e: React.MouseEvent) {
    // Prevent event from bubbling to parent (e.g., ProductCard click)
    e.stopPropagation();

    // Redirect to login if user not logged in
    if (!customerId) {
      navigate('/login');
      return;
    }

    // Toggle favorite
    try {
      toggleFavorite(productId);
    } catch (error) {
      // QuotaExceededError or other storage error
      if (error instanceof Error) {
        alert(error.message);
      } else {
        alert('Erro ao atualizar favoritos');
      }
    }
  }

  // Size variant classes
  const iconSizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
  };

  const buttonSizeClasses = {
    sm: 'p-1',
    md: 'p-2',
    lg: 'p-3',
  };

  return (
    <button
      onClick={handleClick}
      className={cn(
        'rounded-full transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2',
        buttonSizeClasses[size],
        favorited
          ? 'text-red-500 hover:text-red-600'
          : 'text-gray-400 hover:text-red-500'
      )}
      aria-label={favorited ? 'Remover dos Favoritos' : 'Favoritar'}
      title={favorited ? 'Remover dos Favoritos' : 'Favoritar'}
    >
      <div className="flex items-center gap-2">
        <Heart
          className={cn(
            iconSizeClasses[size],
            favorited && 'fill-current'
          )}
        />
        {showLabel && (
          <span className="text-sm font-medium">
            {favorited ? 'Remover dos Favoritos' : 'Favoritar'}
          </span>
        )}
      </div>
    </button>
  );
}
