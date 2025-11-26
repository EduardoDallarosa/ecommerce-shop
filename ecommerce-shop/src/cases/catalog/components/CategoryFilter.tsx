import { useEffect, useRef } from 'react';
import type { Category } from '../../../types/api.types';
import { cn } from '../../../lib/utils';

interface CategoryFilterProps {
  categories: Category[];
  selectedId: string | undefined;
  onSelect: (id: string) => void;
}

export function CategoryFilter({ categories, selectedId, onSelect }: CategoryFilterProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to selected category on mount
  useEffect(() => {
    if (selectedId && containerRef.current) {
      const selectedButton = containerRef.current.querySelector(
        `[data-category-id="${selectedId}"]`
      );
      if (selectedButton) {
        selectedButton.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    }
  }, [selectedId]);

  return (
    <div
      ref={containerRef}
      className="flex gap-2 overflow-x-auto pb-2 border-b scrollbar-hide"
      style={{
        scrollbarWidth: 'none',
        msOverflowStyle: 'none',
      }}
    >
      {categories.map((category) => (
        <button
          key={category.id}
          data-category-id={category.id}
          onClick={() => onSelect(category.id)}
          className={cn(
            'px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors',
            'focus:outline-none focus:ring-2 focus:ring-primary-500',
            selectedId === category.id
              ? 'bg-primary-600 text-white shadow-md'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          )}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}
