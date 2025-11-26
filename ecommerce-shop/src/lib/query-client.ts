import { QueryClient } from '@tanstack/react-query';

/**
 * TanStack Query client configuration
 * Optimized for e-commerce use case balancing cache freshness and performance
 *
 * Configuration rationale (from research.md RT-001):
 * - staleTime: 5min - Products and categories change infrequently
 * - cacheTime: 10min - Keep cached data available for quick navigation
 * - refetchOnWindowFocus: true - Ensure fresh data when user returns to tab
 * - retry: 1 - Retry failed requests once to handle transient errors
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 10, // 10 minutes (formerly cacheTime)
      refetchOnWindowFocus: true,
      retry: 1,
    },
  },
});
