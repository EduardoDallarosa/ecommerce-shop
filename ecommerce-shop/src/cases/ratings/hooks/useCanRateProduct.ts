import { useState, useEffect } from 'react';
import { useAuth } from '../../account/hooks/useAuth';
import { orderService } from '../../../services/api/order.service';
import { hasPurchasedProduct } from '../utils/rating.utils';

/**
 * useCanRateProduct - Hook to check if user can rate a product
 * 
 * Validates that:
 * 1. User is logged in
 * 2. User has purchased the product (exists in non-cancelled orders)
 * 
 * @param productId Product UUID to check
 * @returns Object with canRate boolean and isLoading state
 */
export function useCanRateProduct(productId: string) {
  const { customerId } = useAuth();
  const [canRate, setCanRate] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function checkPurchaseStatus() {
      // User must be logged in
      if (!customerId) {
        setCanRate(false);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);

      try {
        // Fetch user's orders
        const orders = await orderService.listByCustomer(customerId);

        // Check if product was purchased
        const purchased = hasPurchasedProduct(productId, orders);
        setCanRate(purchased);
      } catch (error) {
        console.error('Error checking purchase status:', error);
        setCanRate(false); // Fail-safe: deny rating on error
      } finally {
        setIsLoading(false);
      }
    }

    checkPurchaseStatus();
  }, [productId, customerId]);

  return { canRate, isLoading };
}
