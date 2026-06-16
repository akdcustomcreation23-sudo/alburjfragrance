import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { supabase, Customer, ResellerApplication } from '../lib/supabase';
import type { User, Session } from '@supabase/supabase-js';

interface AuthState {
  user: User | null;
  customer: Customer | null;
  reseller: ResellerApplication | null;
  session: Session | null;
  loading: boolean;
}

interface AuthContextType extends AuthState {
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signUp: (email: string, password: string, fullName?: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ error: Error | null }>;
  updateProfile: (data: Partial<Customer>) => Promise<{ error: Error | null }>;
  refreshCustomer: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    customer: null,
    reseller: null,
    session: null,
    loading: true,
  });

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setState(prev => ({ ...prev, session, user: session?.user ?? null }));
      if (session?.user) {
        fetchCustomer(session.user.id);
      } else {
        setState(prev => ({ ...prev, loading: false }));
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        fetchCustomer(session.user.id);
      } else if (event === 'SIGNED_OUT') {
        setState({ user: null, customer: null, reseller: null, session: null, loading: false });
      } else if (event === 'TOKEN_REFRESHED' && session) {
        setState(prev => ({ ...prev, session, user: session.user }));
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchCustomer = async (userId: string) => {
    try {
      const { data: customer, error } = await supabase
        .from('customers')
        .select('*')
        .eq('id', userId)
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching customer:', error);
      }

      let reseller: ResellerApplication | null = null;
      if (customer?.is_reseller) {
        const { data: resellerData } = await supabase
          .from('reseller_applications')
          .select('*')
          .eq('email', customer.email)
          .eq('status', 'approved')
          .single();
        reseller = resellerData;
      }

      setState(prev => ({
        ...prev,
        customer: customer || null,
        reseller,
        loading: false,
      }));
    } catch (err) {
      console.error('Error in fetchCustomer:', err);
      setState(prev => ({ ...prev, loading: false }));
    }
  };

  const refreshCustomer = async () => {
    if (state.user) {
      await fetchCustomer(state.user.id);
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return { error };
      return { error: null };
    } catch (err) {
      return { error: err as Error };
    }
  };

  const signUp = async (email: string, password: string, fullName?: string) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName },
        },
      });

      if (error) return { error };

      if (data.user) {
        await supabase.from('customers').insert({
          id: data.user.id,
          email,
          full_name: fullName || null,
        });
      }

      return { error: null };
    } catch (err) {
      return { error: err as Error };
    }
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setState({ user: null, customer: null, reseller: null, session: null, loading: false });
  };

  const resetPassword = async (email: string) => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email);
      return { error };
    } catch (err) {
      return { error: err as Error };
    }
  };

  const updateProfile = async (data: Partial<Customer>) => {
    if (!state.user) return { error: new Error('Not authenticated') };

    try {
      const { error } = await supabase
        .from('customers')
        .update({ ...data, updated_at: new Date().toISOString() })
        .eq('id', state.user.id);

      if (!error) {
        await refreshCustomer();
      }

      return { error };
    } catch (err) {
      return { error: err as Error };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        ...state,
        signIn,
        signUp,
        signOut,
        resetPassword,
        updateProfile,
        refreshCustomer,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
