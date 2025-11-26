import axios from 'axios';

/**
 * Axios instance configured for e-commerce API
 * Base URL can be overridden via VITE_API_BASE_URL environment variable
 */
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000',
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Response interceptor for global error handling
 */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Extract user-friendly error message
    const message =
      error.response?.data?.message || 'Erro ao conectar com o servidor';

    // Log error for debugging
    console.error('[API Error]', {
      status: error.response?.status,
      message,
      url: error.config?.url,
    });

    // Return rejected promise with user-friendly message
    return Promise.reject(new Error(message));
  }
);
