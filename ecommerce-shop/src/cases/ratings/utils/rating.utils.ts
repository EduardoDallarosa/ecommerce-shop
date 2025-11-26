import type { OrderDTO } from '../../account/types/order.types';
import { OrderStatus } from '../../account/types/order.types';

/**
 * Check if user has purchased a specific product
 * Validates if productId exists in any non-cancelled order
 * 
 * @param productId Product UUID to check
 * @param orders Array of user's orders
 * @returns true if product was purchased, false otherwise
 */
export function hasPurchasedProduct(
  productId: string,
  orders: OrderDTO[]
): boolean {
  // Iterate over all orders
  for (const order of orders) {
    // Skip cancelled orders
    if (order.status === OrderStatus.CANCELLED) {
      continue;
    }

    // Check if productId exists in any order item
    const hasPurchased = order.items.some(
      (item) => item.product.id === productId
    );

    if (hasPurchased) {
      return true; // Early exit - product found
    }
  }

  return false; // Product not found in any order
}

/**
 * Calculate average rating for a product
 * 
 * @param ratings Array of ratings for the product
 * @returns Average rating (1 decimal place) or 0 if no ratings
 */
export function calculateAverageRating(ratings: { stars: number }[]): number {
  if (ratings.length === 0) {
    return 0;
  }

  const sum = ratings.reduce((acc, rating) => acc + rating.stars, 0);
  const average = sum / ratings.length;

  // Round to 1 decimal place
  return Math.round(average * 10) / 10;
}
