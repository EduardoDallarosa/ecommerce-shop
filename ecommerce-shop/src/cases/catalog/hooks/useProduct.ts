import { useQuery } from '@tanstack/react-query';
import { productService } from '../../../services/api/product.service';

/**
 * Custom hook to fetch single product by ID using TanStack Query
 * Only executes query when id is provided (enabled flag)
 *
 * @param id - UUID of product to fetch (optional)
 * @returns TanStack Query result with product data, loading, and error states
 *
 * @example
 * const { data: product, isLoading, error } = useProduct(productId);
 */
export function useProduct(id: string | undefined) {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => productService.fetchProduct(id!),
    enabled: !!id, // Only run query if id exists
  });
}
