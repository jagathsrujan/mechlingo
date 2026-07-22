import { create } from 'zustand';
import { supabase } from '@/services/supabase';
import { AcademicYear, DailyGoalMinutes, UserProfile } from '@/types/auth';

interface AuthStoreState {
  user: UserProfile | null;
  isLoading: boolean;
  error: string | null;
  
  signIn: (email: string, pass: string) => Promise<boolean>;
  signUp: (email: string, pass: string) => Promise<boolean>;
  signOut: () => Promise<void>;
  completeOnboarding: (academicYear: AcademicYear, dailyGoalMinutes: DailyGoalMinutes) => Promise<boolean>;
  clearError: () => void;
  initializeAuth: () => () => void;
}

export const useAuthStore = create<AuthStoreState>((set, get) => ({
  user: null,
  isLoading: true,
  error: null,

  clearError: () => set({ error: null }),

  signIn: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        set({ error: error.message, isLoading: false });
        return false;
      }

      if (data.user) {
        set({
          user: {
            id: data.user.id,
            email: data.user.email || email,
            academicYear: (data.user.user_metadata?.academicYear as AcademicYear) || undefined,
            dailyGoalMinutes: (data.user.user_metadata?.dailyGoalMinutes as DailyGoalMinutes) || undefined,
            isOnboarded: Boolean(data.user.user_metadata?.isOnboarded),
            createdAt: data.user.created_at,
            updatedAt: new Date().toISOString(),
          },
          isLoading: false,
        });
        return true;
      }
      set({ isLoading: false });
      return false;
    } catch (err: any) {
      set({ error: err.message || 'Authentication failed', isLoading: false });
      return false;
    }
  },

  signUp: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            isOnboarded: false,
          },
        },
      });

      if (error) {
        set({ error: error.message, isLoading: false });
        return false;
      }

      if (data.user) {
        set({
          user: {
            id: data.user.id,
            email: data.user.email || email,
            isOnboarded: false,
            createdAt: data.user.created_at,
            updatedAt: new Date().toISOString(),
          },
          isLoading: false,
        });
        return true;
      }
      set({ isLoading: false });
      return false;
    } catch (err: any) {
      set({ error: err.message || 'Registration failed', isLoading: false });
      return false;
    }
  },

  signOut: async () => {
    set({ isLoading: true });
    await supabase.auth.signOut();
    set({ user: null, isLoading: false, error: null });
  },

  completeOnboarding: async (academicYear, dailyGoalMinutes) => {
    const currentUser = get().user;
    if (!currentUser) return false;

    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase.auth.updateUser({
        data: {
          academicYear,
          dailyGoalMinutes,
          isOnboarded: true,
        },
      });

      if (error) {
        set({ error: error.message, isLoading: false });
        return false;
      }

      if (data.user) {
        set({
          user: {
            ...currentUser,
            academicYear,
            dailyGoalMinutes,
            isOnboarded: true,
            updatedAt: new Date().toISOString(),
          },
          isLoading: false,
        });
        return true;
      }
      set({ isLoading: false });
      return false;
    } catch (err: any) {
      set({ error: err.message || 'Failed to save onboarding details', isLoading: false });
      return false;
    }
  },

  initializeAuth: () => {
    // Listen to Supabase Auth State changes
    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        set({
          user: {
            id: session.user.id,
            email: session.user.email || '',
            academicYear: (session.user.user_metadata?.academicYear as AcademicYear) || undefined,
            dailyGoalMinutes: (session.user.user_metadata?.dailyGoalMinutes as DailyGoalMinutes) || undefined,
            isOnboarded: Boolean(session.user.user_metadata?.isOnboarded),
            createdAt: session.user.created_at,
            updatedAt: new Date().toISOString(),
          },
          isLoading: false,
        });
      } else {
        set({ user: null, isLoading: false });
      }
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  },
}));
