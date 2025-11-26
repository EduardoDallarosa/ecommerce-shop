import { api } from '../../lib/axios';
import type { OrderDTO } from '../../cases/account/types/order.types';

/**
 * Order Service - Backend API integration
 * Handles Order operations for order history and checkout
 */
export const orderService = {
  /**
   * List all orders for a specific customer
   * @param customerId - UUID do cliente
   * @throws Error if backend fails (400, 404, 500, timeout)
   * @returns Array of orders for the customer (empty array if no orders)
   */
  async listByCustomer(customerId: string): Promise<OrderDTO[]> {
    const { data } = await api.get<OrderDTO[]>('/orders', {
      params: { customerId }, // Backend filtra por customerId
    });
    return data;
  },

  /**
   * Get order by ID (for order details page)
   * @param id - UUID do pedido
   * @throws Error with 404 if order not found
   * @returns Order data from backend
   */
  async getById(id: string): Promise<OrderDTO> {
    const { data } = await api.get<OrderDTO>(`/orders/${id}`);
    return data;
  },

  /**
   * Create new order (checkout)
   * @param payload - Order creation payload
   * @throws Error if backend fails (400, 500, timeout)
   * @returns Created order with generated ID from backend
   */
  async create(payload: unknown): Promise<OrderDTO> {
    const { data } = await api.post<OrderDTO>('/orders', payload);
    return data;
  },
};
