import { api } from '../../lib/axios';
import type { CustomerDTO, CreateCustomerDTO } from '../../cases/account/types/auth.types';

/**
 * Customer Service - Backend API integration
 * Handles Customer CRUD operations for dual-write architecture
 */
export const customerService = {
  /**
   * Create new Customer (dual-write during signup)
   * @throws Error if backend fails (timeout, 500, validation)
   * @returns Customer with generated ID from backend
   */
  async create(dto: CreateCustomerDTO): Promise<CustomerDTO> {
    const { data } = await api.post<CustomerDTO>('/customers', dto);
    return data;
  },

  /**
   * Get Customer by email (lookup during login)
   * @throws Error with 404 if customer not found
   * @returns Customer data from backend
   */
  async getByEmail(email: string): Promise<CustomerDTO> {
    // Backend returns array with single customer or empty array
    const { data } = await api.get<CustomerDTO[]>('/customers', {
      params: { email }, // Axios URL-encodes automatically
    });

    if (!data || data.length === 0) {
      throw new Error('Customer not found');
    }

    return data[0];
  },

  /**
   * Get Customer by ID (used in order confirmations)
   * @throws Error with 404 if customer not found
   * @returns Customer data from backend
   */
  async getById(id: string): Promise<CustomerDTO> {
    const { data } = await api.get<CustomerDTO>(`/customers/${id}`);
    return data;
  },
};
