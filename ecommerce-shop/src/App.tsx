import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { PrivateRoute } from './components/PrivateRoute';
import { CatalogPage } from './cases/catalog/pages/CatalogPage';
import { ProductDetailsPage } from './cases/catalog/pages/ProductDetailsPage';
import { CartPage } from './cases/checkout/pages/CartPage';
import { OrdersHistoryPage } from './cases/account/pages/OrdersHistoryPage';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<CatalogPage />} />
          <Route path="/products/:id" element={<ProductDetailsPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route
            path="/account/orders"
            element={
              <PrivateRoute>
                <OrdersHistoryPage />
              </PrivateRoute>
            }
          />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
