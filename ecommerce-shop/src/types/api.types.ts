/**
 * API Data Transfer Objects (DTOs)
 * These interfaces match the backend API response structure
 * Source: Backend API contracts (see specs/1-catalog-cart-phase1/contracts/)
 */

/**
 * Category entity from API
 * Endpoint: GET /categories
 */
export interface Category {
  id: string; // UUID
  name: string;
}

/**
 * Brand entity from API
 * Nested within Product response
 */
export interface Brand {
  id: string; // UUID
  name: string;
}

/**
 * Product entity from API
 * Endpoints:
 * - GET /products?categoryId={uuid} (list)
 * - GET /products/:id (single)
 */
export interface Product {
  id: string; // UUID
  name: string;
  description: string;
  price: number;
  active: boolean;
  category: Category;
  brand: Brand;
  imageUrl?: string; // Optional - fallback to placeholder if absent
}
