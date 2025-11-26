import { useQuery } from '@tanstack/react-query';
import { productService } from '../../../services/api/product.service';

/**
 * Custom hook to fetch products filtered by category using TanStack Query
 * Only executes query when categoryId is provided (enabled flag)
 *
 * @param categoryId - UUID of category to filter by (optional)
 * @returns TanStack Query result with products data, loading, and error states
 *
 * @example
 * const { data: products, isLoading, error } = useProducts(selectedCategoryId);
 */
export function useProducts(categoryId: string | undefined) {
  return useQuery({
    queryKey: ['products', categoryId],
    queryFn: () => productService.fetchProducts(categoryId!),
    enabled: !!categoryId, // Only run query if categoryId exists
  });
}
