import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { Card } from '../../../components/ui/Card';
import { OrderStatusBadge } from './OrderStatusBadge';
import { formatDate, formatCurrency } from '../../../lib/utils';
import type { OrderDTO } from '../types/order.types';

interface OrderCardProps {
  order: OrderDTO;
}

/**
 * Card component for displaying order summary in the list
 * Shows order ID (last 8 chars), date, total, status, and item count
 */
export function OrderCard({ order }: OrderCardProps) {
  const navigate = useNavigate();

  // Calcula total de itens (soma das quantidades)
  const totalItems = order.items.reduce((sum, item) => sum + item.quantity, 0);

  // Obtém últimos 8 caracteres do ID para exibição
  const shortId = order.id.slice(-8).toUpperCase();

  const handleClick = () => {
    navigate(`/account/orders/${order.id}`);
  };

  return (
    <Card
      className="p-4 cursor-pointer hover:shadow-lg transition-shadow"
      onClick={handleClick}
    >
      <div className="flex flex-col gap-3">
        {/* Header: ID e Status */}
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-sm text-gray-500">Pedido</p>
            <p className="font-mono font-semibold text-gray-900">#{shortId}</p>
          </div>
          <OrderStatusBadge status={order.status} />
        </div>

        {/* Data e Total */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          <div>
            <p className="text-xs text-gray-500">Data</p>
            <p className="text-sm font-medium text-gray-900">
              {formatDate(order.createdAt)}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Total</p>
            <p className="text-sm font-semibold text-gray-900">
              {formatCurrency(order.total)}
            </p>
          </div>
          <div className="hidden sm:block">
            <p className="text-xs text-gray-500">Itens</p>
            <p className="text-sm font-medium text-gray-900">
              {totalItems} {totalItems === 1 ? 'item' : 'itens'}
            </p>
          </div>
        </div>

        {/* Lista de Produtos (primeiros 3) */}
        <div className="border-t pt-3">
          <p className="text-xs text-gray-500 mb-2">Produtos</p>
          <ul className="space-y-1">
            {order.items.slice(0, 3).map((item, index) => (
              <li key={index} className="text-sm text-gray-700 flex items-center gap-2">
                <span className="font-medium text-gray-500">{item.quantity}x</span>
                <span className="truncate">{item.product.name}</span>
              </li>
            ))}
            {order.items.length > 3 && (
              <li className="text-sm text-gray-500 italic">
                ... e mais {order.items.length - 3} {order.items.length - 3 === 1 ? 'item' : 'itens'}
              </li>
            )}
          </ul>
        </div>

        {/* Footer: Ver Detalhes */}
        <div className="flex items-center justify-end text-primary-600 hover:text-primary-700 transition-colors pt-2 border-t">
          <span className="text-sm font-medium">Ver Detalhes</span>
          <ChevronRight className="w-4 h-4 ml-1" />
        </div>
      </div>
    </Card>
  );
}
