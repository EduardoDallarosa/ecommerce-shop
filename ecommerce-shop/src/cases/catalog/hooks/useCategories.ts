import { useQuery } from '@tanstack/react-query';
import { categoryService } from '../../../services/api/category.service';

/**
 * Custom hook to fetch categories using TanStack Query
 * Provides automatic caching, refetching, and loading states
 *
 * @returns TanStack Query result with categories data, loading, and error states
 *
 * @example
 * const { data: categories, isLoading, error } = useCategories();
 */
export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: categoryService.fetchCategories,
  });
}
