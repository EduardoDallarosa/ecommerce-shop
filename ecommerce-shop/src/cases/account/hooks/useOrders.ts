import { useQuery } from '@tanstack/react-query';
import { orderService } from '../../../services/api/order.service';
import type { OrderDTO } from '../types/order.types';

/**
 * Custom hook for fetching orders by customer ID
 * Uses TanStack Query for caching and automatic refetching
 *
 * @param customerId - UUID do cliente (obtido do AuthContext)
 * @returns React Query result with orders data, loading state, and refetch function
 *
 * @example
 * const { data: orders, isLoading, error, refetch } = useOrders(customerId);
 */
export function useOrders(customerId: string | null) {
  return useQuery<OrderDTO[], Error>({
    queryKey: ['orders', customerId],
    queryFn: () => {
      if (!customerId) {
        throw new Error('Customer ID is required to fetch orders');
      }
      return orderService.listByCustomer(customerId);
    },
    enabled: !!customerId, // Só executa se customerId estiver disponível
    staleTime: 1000 * 60 * 2, // 2 minutos - permite refetch periódico
    refetchOnWindowFocus: true, // Refetch quando usuário retorna à aba
  });
}
