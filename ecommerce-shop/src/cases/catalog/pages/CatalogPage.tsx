import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useCategories } from '../hooks/useCategories';
import { useProducts } from '../hooks/useProducts';
import { CategoryFilter } from '../components/CategoryFilter';
import { ProductGrid } from '../components/ProductGrid';
import { Input } from '../../../components/ui/Input';
import { Skeleton } from '../../../components/ui/Skeleton';
import type { Product } from '../../../types/api.types';

export function CatalogPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch categories
  const { data: categories, isLoading: categoriesLoading, error: categoriesError } = useCategories();

  // Track user-selected category (null means use default first category)
  const [userSelectedCategoryId, setUserSelectedCategoryId] = useState<string | null>(null);

  // Derive the active categoryId: user selection or first category as default
  const selectedCategoryId = userSelectedCategoryId ?? categories?.[0]?.id;

  // Handler for category selection
  const handleCategorySelect = (categoryId: string) => {
    setUserSelectedCategoryId(categoryId);
  };

  // Fetch products for selected category
  const { data: products, isLoading: productsLoading, error: productsError } = useProducts(selectedCategoryId);

  // Client-side search filtering
  const filteredProducts = useMemo(() => {
    if (!products) return [];
    if (!searchQuery.trim()) return products;

    const query = searchQuery.toLowerCase();
    return products.filter((product) =>
      product.name.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query) ||
      product.brand.name.toLowerCase().includes(query)
    );
  }, [products, searchQuery]);

  const handleProductClick = (product: Product) => {
    navigate(`/products/${product.id}`);
  };

  // Error states
  if (categoriesError) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-semibold text-red-600">
          Erro ao carregar categorias
        </h2>
        <p className="text-gray-600 mt-2">
          {categoriesError instanceof Error ? categoriesError.message : 'Tente novamente mais tarde'}
        </p>
      </div>
    );
  }

  if (productsError) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-semibold text-red-600">
          Erro ao carregar produtos
        </h2>
        <p className="text-gray-600 mt-2">
          {productsError instanceof Error ? productsError.message : 'Tente novamente mais tarde'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Catálogo de Produtos
        </h1>
        <p className="text-gray-600 mt-2">
          Explore nossa seleção de cafés especiais e acessórios
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <Input
          type="search"
          placeholder="Buscar produtos..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Category Filter */}
      {categoriesLoading ? (
        <div className="flex gap-2 overflow-x-auto pb-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-10 w-32 rounded-lg flex-shrink-0" />
          ))}
        </div>
      ) : categories && categories.length > 0 ? (
        <CategoryFilter
          categories={categories}
          selectedId={selectedCategoryId}
          onSelect={handleCategorySelect}
        />
      ) : null}

      {/* Products Grid */}
      <div>
        {searchQuery && (
          <p className="text-sm text-gray-600 mb-4">
            {filteredProducts.length} produto{filteredProducts.length !== 1 ? 's' : ''} encontrado{filteredProducts.length !== 1 ? 's' : ''}
          </p>
        )}

        <ProductGrid
          products={filteredProducts}
          isLoading={productsLoading}
          onProductClick={handleProductClick}
        />
      </div>
    </div>
  );
}
