import { useState, useEffect, type ReactNode } from 'react';
import type { User, Session } from '@supabase/supabase-js';
import { supabase } from '../../../lib/supabase';
import { customerService } from '../../../services/api/customer.service';
import type { AuthContextType, RegisterData, Credentials } from '../types/auth.types';
import { AuthContext } from './AuthContext';
import axios from 'axios';

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  // State
  const [user, setUser] = useState<User | null>(null);
  const [customerId, setCustomerId] = useState<string | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  /**
   * Fetch customerId from backend by email
   * Implements auto-recovery if customer not found
   */
  async function fetchCustomerId(email: string, supabaseUserId: string, userName?: string) {
    try {
      const customer = await customerService.getByEmail(email);
      setCustomerId(customer.id);
    } catch {
      // Customer not found - auto-recovery scenario (dual-write failed during signup)
      console.warn('Customer not found for authenticated user. Auto-creating...');

      try {
        const customer = await customerService.create({
          name: userName || email.split('@')[0], // fallback if name doesn't exist
          email,
          supabaseUserId,
        });
        setCustomerId(customer.id);
        console.log('Customer auto-created successfully:', customer.id);
      } catch (createError) {
        console.error('Failed to auto-create customer:', createError);
        throw new Error(
          'Erro ao recuperar perfil. Sua conta existe mas há inconsistências. Contate suporte.'
        );
      }
    }
  }

  /**
   * Sign up new user (dual-write: Supabase + Backend Customer)
   */
  async function signUp({ name, email, password }: RegisterData): Promise<void> {
    setIsLoading(true);
    try {
      // 1. Create user in Supabase (first step)
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { name },
        },
      });

      if (error) throw error;
      if (!data.user) throw new Error('Falha ao criar usuário no Supabase');

      // 2. Create Customer in backend (second step - may fail)
      try {
        const customer = await customerService.create({
          name,
          email,
          supabaseUserId: data.user.id,
        });

        setCustomerId(customer.id);
        setUser(data.user);
        setSession(data.session);

        // ✅ Success - dual-write complete
      } catch (backendError) {
        // ❌ Backend failed, but user exists in Supabase

        if (axios.isAxiosError(backendError)) {
          // 409 Conflict - email already exists in backend
          if (backendError.response?.status === 409) {
            try {
              const existingCustomer = await customerService.getByEmail(email);
              setCustomerId(existingCustomer.id);
              setUser(data.user);
              setSession(data.session);
              // ✅ Recovered - dual-write was inconsistent but fixed
              return;
            } catch {
              throw new Error('Erro crítico: perfil inconsistente. Contate suporte.');
            }
          }

          // Timeout - backend might be processing
          if (backendError.code === 'ECONNABORTED') {
            throw new Error(
              'Erro ao configurar perfil (timeout). Sua conta foi criada - tente fazer login.'
            );
          }
        }

        // Generic backend error
        throw new Error(
          'Erro ao criar perfil. Sua conta foi criada - tente fazer login em alguns instantes.'
        );
      }
    } finally {
      setIsLoading(false);
    }
  }

  /**
   * Sign in existing user
   * Implements auto-recovery if customer not found in backend
   */
  async function signIn({ email, password }: Credentials): Promise<void> {
    setIsLoading(true);
    try {
      // 1. Authenticate via Supabase
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;
      if (!data.user) throw new Error('Falha no login');

      setUser(data.user);
      setSession(data.session);

      // 2. Fetch customerId from backend (with auto-recovery)
      await fetchCustomerId(
        data.user.email!,
        data.user.id,
        data.user.user_metadata.name
      );
    } finally {
      setIsLoading(false);
    }
  }

  /**
   * Sign out current user
   */
  async function signOut(): Promise<void> {
    setIsLoading(true);
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;

      // Clear all state
      setUser(null);
      setCustomerId(null);
      setSession(null);
    } finally {
      setIsLoading(false);
    }
  }

  // Session persistence & auth state listener
  useEffect(() => {
    // 1. Recover existing session on mount
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);

      if (session?.user) {
        // 2. Fetch customerId from backend
        fetchCustomerId(
          session.user.email!,
          session.user.id,
          session.user.user_metadata.name
        )
          .catch((error) => {
            console.error('Failed to fetch customer on session recovery:', error);
          })
          .finally(() => {
            setIsLoading(false);
          });
      } else {
        setIsLoading(false);
      }
    });

    // 3. Listen for auth state changes (login, logout, token refresh)
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);

      if (session?.user) {
        fetchCustomerId(
          session.user.email!,
          session.user.id,
          session.user.user_metadata.name
        ).catch((error) => {
          console.error('Failed to fetch customer on auth state change:', error);
        });
      } else {
        setCustomerId(null);
        setIsLoading(false);
      }
    });

    // 4. Cleanup on unmount
    return () => subscription.unsubscribe();
  }, []);

  const value: AuthContextType = {
    user,
    customerId,
    session,
    isLoading,
    signUp,
    signIn,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
