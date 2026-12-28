"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { toast } from "sonner";
import type { User } from "@/types/user";
import { authService } from "@/services/auth.service";
import { getStoredToken, setStoredToken } from "@/services/api";

export interface AuthContextValue {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (payload: Record<string, unknown>) => Promise<User>;
  googleLogin: (payload: {
    credential?: string;
    accessToken?: string;
    role?: "user" | "operator";
  }) => Promise<User>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<User | null>;
  setUser: (user: User | null) => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    try {
      const token = getStoredToken();
      if (!token) {
        setUser(null);
        return null;
      }
      const res = await authService.me();
      setUser(res.data.user);
      return res.data.user;
    } catch {
      setStoredToken(null);
      setUser(null);
      return null;
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        await refreshUser();
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [refreshUser]);

  const login = useCallback(async (email: string, password: string) => {
    const res = await authService.login(email, password);
    setUser(res.data.user);
    return res.data.user;
  }, []);

  const register = useCallback(async (payload: Record<string, unknown>) => {
    const res = await authService.register(payload);
    setUser(res.data.user);
    return res.data.user;
  }, []);

  const googleLogin = useCallback(
    async (payload: {
      credential?: string;
      accessToken?: string;
      role?: "user" | "operator";
    }) => {
      const res = await authService.googleLogin(payload);
      setUser(res.data.user);
      return res.data.user;
    },
    []
  );

  const logout = useCallback(async () => {
    await authService.logout();
    setUser(null);
    toast.success("You have been signed out safely.");
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user),
      login,
      register,
      googleLogin,
      logout,
      refreshUser,
      setUser,
    }),
    [user, loading, login, register, googleLogin, logout, refreshUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
