/**
 * Order Status Enum - Possible states of an order
 */
export enum OrderStatus {
  NEW = 'NEW',
  SEPARATION = 'SEPARATION',
  INVOICED = 'INVOICED',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED',
}

/**
 * Order Item Data Transfer Object - Represents an item within an order
 */
export interface OrderItemDTO {
  product: {
    id: string; // UUID do produto
    name: string; // Nome do produto (snapshot)
  };
  quantity: number; // Quantidade pedida (inteiro positivo)
  unitPrice: number; // Preço unitário no momento do pedido (snapshot)
}

/**
 * Order Data Transfer Object - Represents a complete order
 */
export interface OrderDTO {
  id: string; // UUID do pedido
  customer: {
    id: string; // UUID do cliente
    name: string; // Nome do cliente (snapshot)
    email: string; // Email do cliente (snapshot)
  };
  items: OrderItemDTO[]; // Array de itens do pedido
  total: number; // Valor total do pedido
  status: OrderStatus; // Status atual do pedido
  createdAt: string; // Timestamp ISO 8601 de criação
}
