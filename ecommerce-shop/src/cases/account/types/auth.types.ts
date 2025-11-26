import type { User, Session } from '@supabase/supabase-js';

/**
 * Customer Data Transfer Object - Backend representation
 */
export interface CustomerDTO {
  id: string; // UUID do Customer (backend)
  name: string; // Nome completo
  email: string; // Email (deve coincidir com AuthUser.email)
  supabaseUserId: string; // UUID do AuthUser (Supabase)
  active: boolean; // Se cliente está ativo
  createdAt: string; // ISO 8601 timestamp
}

/**
 * Create Customer Data Transfer Object - Para criação (POST /customers)
 */
export interface CreateCustomerDTO {
  name: string;
  email: string;
  supabaseUserId: string;
}

/**
 * Credentials for login
 */
export interface Credentials {
  email: string;
  password: string;
}

/**
 * Registration data (signup)
 */
export interface RegisterData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

/**
 * Auth Context Type - Exposes authentication state and methods
 */
export interface AuthContextType {
  // State
  user: User | null; // Supabase user (from Auth)
  customerId: string | null; // Customer ID (from backend)
  session: Session | null; // Supabase session
  isLoading: boolean; // Loading state (session recovery, customer sync)

  // Methods
  signUp: (data: RegisterData) => Promise<void>;
  signIn: (credentials: Credentials) => Promise<void>;
  signOut: () => Promise<void>;
}
