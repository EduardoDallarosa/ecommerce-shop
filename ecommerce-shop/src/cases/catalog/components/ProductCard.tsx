import { ShoppingCart } from 'lucide-react';
import type { Product } from '../../../types/api.types';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { formatPrice } from '../../../lib/utils';
import { useCart } from '../../checkout/hooks/useCart';
import { FavoriteButton } from '../../favorites/components/FavoriteButton';

interface ProductCardProps {
  product: Product;
  onViewDetails?: () => void;
}

export function ProductCard({ product, onViewDetails }: ProductCardProps) {
  const { addToCart } = useCart();

  const imageUrl = product.imageUrl || 
    `https://source.unsplash.com/400x300/?coffee,${encodeURIComponent(product.name)}`;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <Card 
      className="cursor-pointer hover:shadow-lg transition-shadow group"
      onClick={onViewDetails}
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-gray-100">
        <img 
          src={imageUrl}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        {!product.active && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="text-white font-semibold">Indisponível</span>
          </div>
        )}
        
        {/* Favorite Button - Top Right Corner */}
        <div className="absolute top-2 right-2 bg-white rounded-full shadow-md">
          <FavoriteButton productId={product.id} size="sm" />
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Brand */}
        <p className="text-xs text-gray-600 font-medium uppercase tracking-wide">
          {product.brand.name}
        </p>

        {/* Name */}
        <h3 className="font-semibold text-lg mt-1 text-gray-900 line-clamp-2">
          {product.name}
        </h3>

        {/* Category */}
        <p className="text-sm text-gray-500 mt-1">
          {product.category.name}
        </p>

        {/* Price and Action */}
        <div className="flex items-center justify-between mt-4">
          <p className="text-xl font-bold text-primary-600">
            {formatPrice(product.price)}
          </p>

          <Button
            size="sm"
            onClick={handleAddToCart}
            disabled={!product.active}
            className="gap-1"
          >
            <ShoppingCart className="w-4 h-4" />
            Comprar
          </Button>
        </div>
      </div>
    </Card>
  );
}
