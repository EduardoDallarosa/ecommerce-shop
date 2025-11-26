import { api } from '../../lib/axios';
import type { Category } from '../../types/api.types';

/**
 * Category API service
 * Handles all category-related API calls
 */
export const categoryService = {
  /**
   * Fetch all categories from API
   * Endpoint: GET /categories
   *
   * @returns Promise resolving to array of categories
   * @throws Error if API call fails
   */
  async fetchCategories(): Promise<Category[]> {
    const { data } = await api.get<Category[]>('/categories');
    return data;
  },
};
