import { Link } from 'react-router-dom';
import { ShoppingCart, Package } from 'lucide-react';
import { useCart } from '../../cases/checkout/hooks/useCart';
import { useAuth } from '../../cases/account/hooks/useAuth';
import { Badge } from '../ui/Badge';

export function Header() {
  const { totalItems } = useCart();
  const { user } = useAuth();

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">C</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Coffee Shop</h1>
              <p className="text-xs text-gray-600">Produtos Especiais</p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-2">
            {/* Meus Pedidos - Only show when user is logged in */}
            {user && (
              <Link
                to="/account/orders"
                className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors flex items-center gap-2"
                aria-label="Meus Pedidos"
              >
                <Package className="w-6 h-6 text-gray-700" />
                <span className="hidden sm:inline text-sm font-medium text-gray-700">
                  Meus Pedidos
                </span>
              </Link>
            )}

            {/* Cart Button */}
            <Link
              to="/cart"
              className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label={`Carrinho com ${totalItems} items`}
            >
              <ShoppingCart className="w-6 h-6 text-gray-700" />
              {totalItems > 0 && (
                <Badge
                  count={totalItems}
                  className="absolute -top-1 -right-1"
                />
              )}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
