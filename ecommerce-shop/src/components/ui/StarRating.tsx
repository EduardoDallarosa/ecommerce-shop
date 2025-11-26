import { useState } from 'react';
import { Star } from 'lucide-react';
import { cn } from '../../lib/utils';

interface StarRatingProps {
  /**
   * Current rating value (0-5)
   */
  value: number;

  /**
   * Callback when user selects a star (undefined = readonly mode)
   */
  onChange?: (value: number) => void;

  /**
   * Force readonly mode even if onChange is provided
   */
  readonly?: boolean;

  /**
   * Size variant
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg';

  /**
   * Display numeric value next to stars (ex: "4.5")
   * @default false
   */
  showValue?: boolean;
}

/**
 * StarRating - Interactive or readonly star rating component
 * 
 * Features:
 * - 5 stars display
 * - Hover preview (interactive mode)
 * - Click to set rating (interactive mode)
 * - Keyboard navigation (Arrow keys)
 * - Accessibility support
 * - Size variants
 */
export function StarRating({
  value,
  onChange,
  readonly = false,
  size = 'md',
  showValue = false,
}: StarRatingProps) {
  const [hoverValue, setHoverValue] = useState<number | null>(null);

  // Determine if component is interactive
  const isInteractive = !readonly && onChange !== undefined;

  // Display value (use hover value if hovering, otherwise current value)
  const displayValue = hoverValue ?? value;

  /**
   * Handle star click
   */
  function handleClick(starValue: number) {
    if (!isInteractive) return;
    onChange(starValue);
  }

  /**
   * Handle keyboard navigation
   */
  function handleKeyDown(event: React.KeyboardEvent) {
    if (!isInteractive) return;

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      const newValue = Math.min(value + 1, 5);
      onChange(newValue);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      const newValue = Math.max(value - 1, 0);
      onChange(newValue);
    }
  }

  // Size variant classes
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
  };

  const gapClasses = {
    sm: 'gap-0.5',
    md: 'gap-1',
    lg: 'gap-1.5',
  };

  return (
    <div className="flex items-center gap-2">
      <div
        className={cn('flex', gapClasses[size])}
        role={isInteractive ? 'radiogroup' : undefined}
        aria-label="Avaliação do produto"
        tabIndex={isInteractive ? 0 : undefined}
        onKeyDown={handleKeyDown}
      >
        {[1, 2, 3, 4, 5].map((starValue) => {
          const isFilled = displayValue >= starValue;
          const isPartiallyFilled =
            displayValue > starValue - 1 && displayValue < starValue;

          return (
            <button
              key={starValue}
              type="button"
              onClick={() => handleClick(starValue)}
              onMouseEnter={() =>
                isInteractive && setHoverValue(starValue)
              }
              onMouseLeave={() => isInteractive && setHoverValue(null)}
              disabled={!isInteractive}
              className={cn(
                'transition-all duration-150',
                isInteractive && 'cursor-pointer hover:scale-110',
                !isInteractive && 'cursor-default'
              )}
              aria-label={`${starValue} estrela${starValue > 1 ? 's' : ''}`}
              role={isInteractive ? 'radio' : undefined}
              aria-checked={isInteractive ? value === starValue : undefined}
            >
              <Star
                className={cn(
                  sizeClasses[size],
                  'transition-colors duration-150',
                  isFilled || isPartiallyFilled
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'text-gray-300'
                )}
              />
            </button>
          );
        })}
      </div>

      {showValue && (
        <span className="text-sm font-medium text-gray-700">
          {value > 0 ? value.toFixed(1) : '—'}
        </span>
      )}
    </div>
  );
}
