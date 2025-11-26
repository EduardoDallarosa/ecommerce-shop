import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { useProduct } from '../hooks/useProduct';
import { useCart } from '../../checkout/hooks/useCart';
import { useCanRateProduct } from '../../ratings/hooks/useCanRateProduct';
import { useRatings } from '../../ratings/hooks/useRatings';
import { Button } from '../../../components/ui/Button';
import { Separator } from '../../../components/ui/Separator';
import { Skeleton } from '../../../components/ui/Skeleton';
import { StarRating } from '../../../components/ui/StarRating';
import { formatPrice } from '../../../lib/utils';

export function ProductDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: product, isLoading, error } = useProduct(id);
  const { addToCart } = useCart();
  
  // Ratings hooks
  const { canRate, isLoading: isCheckingPurchase } = useCanRateProduct(id || '');
  const { currentRating, submitRating } = useRatings(id || '');
  const [ratingValue, setRatingValue] = useState(currentRating?.stars || 0);
  const [ratingError, setRatingError] = useState<string | null>(null);
  const [ratingSuccess, setRatingSuccess] = useState(false);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product);
      // Show feedback (could use toast notification here)
      alert('Produto adicionado ao carrinho!');
    }
  };

  const handleRatingChange = (stars: number) => {
    setRatingValue(stars);
    setRatingError(null);
    setRatingSuccess(false);
  };

  const handleSubmitRating = () => {
    if (ratingValue === 0) {
      setRatingError('Selecione uma avaliação de 1 a 5 estrelas');
      return;
    }

    try {
      submitRating(ratingValue);
      setRatingSuccess(true);
      setRatingError(null);
      setTimeout(() => setRatingSuccess(false), 3000);
    } catch (err) {
      if (err instanceof Error) {
        setRatingError(err.message);
      } else {
        setRatingError('Erro ao salvar avaliação');
      }
      setRatingSuccess(false);
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb Skeleton */}
        <Skeleton className="h-4 w-64 mb-6" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image Skeleton */}
          <Skeleton className="w-full h-96 rounded-lg" />

          {/* Content Skeleton */}
          <div className="space-y-4">
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-8 w-40" />
            <Skeleton className="h-px w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-12 w-full mt-6" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-semibold text-red-600">
          Produto não encontrado
        </h2>
        <p className="text-gray-600 mt-2">
          {error instanceof Error ? error.message : 'O produto que você está procurando não existe'}
        </p>
        <Button
          variant="ghost"
          onClick={() => navigate('/')}
          className="mt-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar para o catálogo
        </Button>
      </div>
    );
  }

  const imageUrl = product.imageUrl || 
    `https://source.unsplash.com/800x600/?coffee,${encodeURIComponent(product.name)}`;

  return (
    <div className="max-w-6xl mx-auto">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-600 mb-6">
        <Link to="/" className="hover:text-primary-600 transition-colors">
          Início
        </Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-400">{product.category.name}</span>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-900 font-medium truncate max-w-xs">
          {product.name}
        </span>
      </nav>

      {/* Product Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Image */}
        <div className="relative">
          <img
            src={imageUrl}
            alt={product.name}
            className="w-full rounded-lg shadow-xl"
            loading="eager"
          />
          {!product.active && (
            <div className="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center">
              <span className="text-white text-xl font-semibold">
                Produto Indisponível
              </span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="space-y-6">
          {/* Brand */}
          <div>
            <span className="text-sm text-gray-600 font-medium uppercase tracking-wide">
              {product.brand.name}
            </span>
          </div>

          {/* Name */}
          <h1 className="text-4xl font-bold text-gray-900">
            {product.name}
          </h1>

          {/* Price */}
          <div>
            <p className="text-3xl font-bold text-primary-600">
              {formatPrice(product.price)}
            </p>
          </div>

          <Separator />

          {/* Description */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-3">
              Descrição
            </h2>
            <div className="prose prose-sm max-w-none text-gray-600">
              {product.description}
            </div>
          </div>

          {/* Category Info */}
          <div className="flex items-center gap-4 text-sm">
            <div>
              <span className="text-gray-600">Categoria:</span>
              <span className="ml-2 font-medium text-gray-900">
                {product.category.name}
              </span>
            </div>
          </div>

          <Separator />

          {/* Actions */}
          <div className="space-y-3">
            <Button
              size="lg"
              onClick={handleAddToCart}
              disabled={!product.active}
              className="w-full gap-2"
            >
              <ShoppingCart className="w-5 h-5" />
              Adicionar ao Carrinho
            </Button>

            <Button
              variant="ghost"
              onClick={() => navigate('/')}
              className="w-full"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Continuar Comprando
            </Button>
          </div>
        </div>
      </div>

      {/* Ratings Section */}
      <div className="mt-12 max-w-2xl">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Avaliações</h2>
        
        {isCheckingPurchase ? (
          <div className="space-y-3">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-16 w-full" />
          </div>
        ) : canRate ? (
          <div className="bg-gray-50 rounded-lg p-6 space-y-4">
            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">
                {currentRating 
                  ? 'Você já avaliou este produto. Selecione novamente para atualizar:' 
                  : 'Avalie este produto:'}
              </p>
              <StarRating
                value={ratingValue}
                onChange={handleRatingChange}
                size="lg"
              />
            </div>

            {currentRating && (
              <div className="text-sm text-gray-600">
                <p>
                  Sua avaliação atual: <strong>{currentRating.stars} estrela{currentRating.stars > 1 ? 's' : ''}</strong>
                </p>
                {currentRating.createdAt && (
                  <p className="text-xs text-gray-500 mt-1">
                    Avaliado em {new Date(currentRating.createdAt).toLocaleDateString('pt-BR')}
                  </p>
                )}
              </div>
            )}

            <Button
              onClick={handleSubmitRating}
              disabled={ratingValue === 0}
              className="w-full sm:w-auto"
            >
              {currentRating ? 'Atualizar Avaliação' : 'Enviar Avaliação'}
            </Button>

            {ratingSuccess && (
              <div className="p-3 bg-green-50 border border-green-200 rounded-md">
                <p className="text-sm text-green-800">
                  ✓ Avaliação salva com sucesso!
                </p>
              </div>
            )}

            {ratingError && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                <p className="text-sm text-red-800">{ratingError}</p>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
            <p className="text-yellow-800">
              <strong>Compre este produto para avaliar.</strong>
            </p>
            <p className="text-sm text-yellow-700 mt-2">
              Apenas clientes que compraram este produto podem deixar uma avaliação.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
