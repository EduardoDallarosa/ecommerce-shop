import { useNavigate } from 'react-router-dom';
import { RefreshCw, ShoppingBag, AlertCircle } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useOrders } from '../hooks/useOrders';
import { OrderCard } from '../components/OrderCard';
import { Skeleton } from '../../../components/ui/Skeleton';
import { Button } from '../../../components/ui/Button';

/**
 * Orders History Page - Displays list of user's orders
 * Shows loading state, empty state, and error state
 * Orders are sorted by date (most recent first)
 */
export function OrdersHistoryPage() {
  const navigate = useNavigate();
  const { customerId } = useAuth();
  const { data: orders, isLoading, error, refetch } = useOrders(customerId);

  // Loading State
  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Skeleton className="h-8 w-48 mb-2" />
          <Skeleton className="h-4 w-64" />
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-64 rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Erro ao Carregar Pedidos
          </h2>
          <p className="text-gray-600 mb-6">
            {error.message || 'Não foi possível carregar seus pedidos. Tente novamente.'}
          </p>
          <Button onClick={() => refetch()} variant="primary">
            <RefreshCw className="w-4 h-4 mr-2" />
            Tentar Novamente
          </Button>
        </div>
      </div>
    );
  }

  // Empty State
  if (!orders || orders.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto text-center">
          <ShoppingBag className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Você ainda não fez nenhum pedido
          </h2>
          <p className="text-gray-600 mb-6">
            Explore nosso catálogo e encontre produtos incríveis para você!
          </p>
          <Button onClick={() => navigate('/')} variant="primary">
            Ir para a Loja
          </Button>
        </div>
      </div>
    );
  }

  // Ordena pedidos por data (mais recente primeiro)
  const sortedOrders = [...orders].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  // Success State - Lista de Pedidos
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">
            Meus Pedidos
          </h1>
          <p className="text-gray-600">
            {orders.length} {orders.length === 1 ? 'pedido' : 'pedidos'} encontrado
            {orders.length === 1 ? '' : 's'}
          </p>
        </div>
        <Button
          onClick={() => refetch()}
          variant="ghost"
          className="flex items-center gap-2"
          aria-label="Atualizar lista de pedidos"
        >
          <RefreshCw className="w-4 h-4" />
          <span className="hidden sm:inline">Atualizar</span>
        </Button>
      </div>

      {/* Lista de Pedidos */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sortedOrders.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
      </div>
    </div>
  );
}
