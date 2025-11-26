import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { OrderStatus } from '../cases/account/types/order.types';

/**
 * Utility function to conditionally merge Tailwind CSS classes
 * Combines clsx for conditional class names with tailwind-merge to handle conflicts
 *
 * @example
 * cn('px-4 py-2', isActive && 'bg-blue-600', 'bg-gray-200')
 * // If isActive=true: 'px-4 py-2 bg-blue-600' (bg-gray-200 removed by twMerge)
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format number as Brazilian Real currency
 *
 * @param value - Numeric value to format
 * @returns Formatted currency string (e.g., "R$ 45,90")
 *
 * @example
 * formatPrice(45.90) // "R$ 45,90"
 * formatPrice(1234.56) // "R$ 1.234,56"
 */
export function formatPrice(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

/**
 * Alias for formatPrice - Format number as Brazilian Real currency
 *
 * @param value - Numeric value to format
 * @returns Formatted currency string (e.g., "R$ 10,00")
 *
 * @example
 * formatCurrency(10) // "R$ 10,00"
 * formatCurrency(45.90) // "R$ 45,90"
 */
export function formatCurrency(value: number): string {
  return formatPrice(value);
}

/**
 * Format ISO 8601 date string to Brazilian format DD/MM/YYYY
 *
 * @param date - ISO 8601 date string or Date object
 * @returns Formatted date string (e.g., "23/11/2025")
 *
 * @example
 * formatDate("2025-11-23T15:45:00.000Z") // "23/11/2025"
 * formatDate(new Date()) // "23/11/2025"
 * formatDate("invalid") // "Data indisponível"
 */
export function formatDate(date: string | Date): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;

  // Validar data válida
  if (isNaN(dateObj.getTime())) {
    console.error('Invalid date provided to formatDate:', date);
    return 'Data indisponível';
  }

  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(dateObj);
}

/**
 * Alias for formatDate - Format date to DD/MM/YYYY
 *
 * @param date - ISO 8601 date string or Date object
 * @returns Formatted date string (e.g., "23/11/2025")
 *
 * @example
 * formatOrderDate("2025-11-23T15:45:00.000Z") // "23/11/2025"
 */
export function formatOrderDate(date: string | Date): string {
  return formatDate(date);
}

/**
 * Get Portuguese label for order status
 *
 * @param status - OrderStatus enum value
 * @returns Translated status label
 *
 * @example
 * getOrderStatusLabel(OrderStatus.NEW) // "Novo"
 * getOrderStatusLabel(OrderStatus.DELIVERED) // "Entregue"
 */
export function getOrderStatusLabel(status: OrderStatus): string {
  const labels: Record<OrderStatus, string> = {
    [OrderStatus.NEW]: 'Novo',
    [OrderStatus.SEPARATION]: 'Em Separação',
    [OrderStatus.INVOICED]: 'Faturado',
    [OrderStatus.SHIPPED]: 'Enviado',
    [OrderStatus.DELIVERED]: 'Entregue',
    [OrderStatus.CANCELLED]: 'Cancelado',
  };

  return labels[status] ?? status; // Fallback para status desconhecido
}

/**
 * Get Tailwind CSS classes for order status badge
 *
 * @param status - OrderStatus enum value
 * @returns Tailwind CSS classes for background and text color
 *
 * @example
 * getOrderStatusColor(OrderStatus.NEW) // "bg-blue-100 text-blue-800"
 * getOrderStatusColor(OrderStatus.DELIVERED) // "bg-green-100 text-green-800"
 */
export function getOrderStatusColor(status: OrderStatus): string {
  const colors: Record<OrderStatus, string> = {
    [OrderStatus.NEW]: 'bg-blue-100 text-blue-800',
    [OrderStatus.SEPARATION]: 'bg-orange-100 text-orange-800',
    [OrderStatus.INVOICED]: 'bg-purple-100 text-purple-800',
    [OrderStatus.SHIPPED]: 'bg-cyan-100 text-cyan-800',
    [OrderStatus.DELIVERED]: 'bg-green-100 text-green-800',
    [OrderStatus.CANCELLED]: 'bg-red-100 text-red-800',
  };

  return colors[status] ?? 'bg-gray-100 text-gray-800'; // Fallback neutro
}

