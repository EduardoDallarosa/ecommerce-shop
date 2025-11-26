import { api } from '../../lib/axios';
import type { Product } from '../../types/api.types';

/**
 * Product API service
 * Handles all product-related API calls
 */
export const productService = {
  /**
   * Fetch products filtered by category
   * Endpoint: GET /products?categoryId={uuid}
   *
   * @param categoryId - UUID of category to filter by (REQUIRED per API contract)
   * @returns Promise resolving to array of products
   * @throws Error if API call fails or categoryId is missing
   */
  async fetchProducts(categoryId: string): Promise<Product[]> {
    if (!categoryId) {
      throw new Error('categoryId is required to fetch products');
    }

    const { data } = await api.get<Product[]>('/products', {
      params: { categoryId },
    });
    return data;
  },

  /**
   * Fetch single product by ID
   * Endpoint: GET /products/:id
   *
   * @param id - UUID of product to fetch
   * @returns Promise resolving to product details
   * @throws Error if API call fails or product not found
   */
  async fetchProduct(id: string): Promise<Product> {
    const { data } = await api.get<Product>(`/products/${id}`);
    return data;
  },
};
