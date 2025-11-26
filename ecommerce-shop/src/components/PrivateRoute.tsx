import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../cases/account/hooks/useAuth';

interface PrivateRouteProps {
  children: React.ReactNode;
}

/**
 * PrivateRoute component - Protects routes requiring authentication
 * Redirects to login page if user is not authenticated
 * Preserves intended destination via returnUrl query parameter
 */
export function PrivateRoute({ children }: PrivateRouteProps) {
  const { user, isLoading } = useAuth();
  const location = useLocation();

  // Aguarda carregamento da sessão
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600" />
      </div>
    );
  }

  // Redireciona para login se não autenticado
  if (!user) {
    return <Navigate to={`/login?returnUrl=${location.pathname}`} replace />;
  }

  // Renderiza conteúdo protegido
  return <>{children}</>;
}
