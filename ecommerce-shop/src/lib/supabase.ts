import { createClient } from '@supabase/supabase-js';

// Environment variables validation
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Missing Supabase environment variables. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env file.'
  );
}

// Create Supabase client with auth configuration
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    // Persist session in localStorage (default: true)
    persistSession: true,

    // Auto-refresh token before expiration (default: true)
    autoRefreshToken: true,

    // Detect session in URL (useful for email verification - not used in Phase 2)
    detectSessionInUrl: true,

    // Storage for tokens (default: window.localStorage)
    storage: window.localStorage,

    // Storage key prefix (default: 'sb')
    storageKey: 'supabase.auth.token',
  },
});

// Test connection on import
supabase.auth.getSession().then(({ data, error }) => {
  if (error) {
    console.error('Supabase connection error:', error);
  } else {
    console.log('Supabase connected. Session:', data.session ? 'Active' : 'None');
  }
});
