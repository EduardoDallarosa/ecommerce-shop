import { getOrderStatusLabel, getOrderStatusColor } from '../../../lib/utils';
import { OrderStatus } from '../types/order.types';

interface OrderStatusBadgeProps {
  status: OrderStatus;
}

/**
 * Badge component for displaying order status with appropriate color
 * Maps OrderStatus enum to Portuguese labels and Tailwind colors
 */
export function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  const label = getOrderStatusLabel(status);
  const colorClasses = getOrderStatusColor(status);

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClasses}`}
      aria-label={`Status: ${label}`}
    >
      {label}
    </span>
  );
}
