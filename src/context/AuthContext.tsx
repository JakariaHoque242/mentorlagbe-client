"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { toast } from "sonner";
import { apiFetch, getStoredToken, setStoredToken } from "@/lib/api";
import {
  authClient,
  getBetterAuthToken,
  setBetterAuthToken,
} from "@/lib/auth-client";
import type { User } from "@/types";

interface SignUpPayload {
  name: string;
  email: string;
  password: string;
  role: "student" | "tutor";
}

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<User>;
  signUp: (payload: SignUpPayload) => Promise<User>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  refreshUser: () => Promise<User | null>;
  updateLocalUser: (patch: Partial<User>) => void;
  toggleBookmark: (tuitionId: string) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const exchangeSessionForJwt = useCallback(async (): Promise<User | null> => {
    try {
      const baToken = getBetterAuthToken();
      const headers: Record<string, string> = {};
      if (baToken) {
        headers.Authorization = `Bearer ${baToken}`;
      }

      const data = await apiFetch<{
        success: boolean;
        token: string;
        user: User;
      }>("/api/jwt/issue", {
        method: "POST",
        auth: false,
        headers,
      });

      if (data?.token && data?.user) {
        setStoredToken(data.token);
        setUser(data.user);
        return data.user;
      }
      return null;
    } catch {
      return null;
    }
  }, []);

  const refreshUser = useCallback(async (): Promise<User | null> => {
    try {
      // 1. Try existing JWT or HttpOnly ml_token cookie
      const existingToken = getStoredToken();
      const headers: Record<string, string> = {};
      if (existingToken) {
        headers.Authorization = `Bearer ${existingToken}`;
      }

      const meRes = await apiFetch<{
        success: boolean;
        user: User;
        token?: string;
      }>("/api/jwt/me", {
        method: "GET",
        headers,
      });

      if (meRes?.user) {
        if (meRes.token) setStoredToken(meRes.token);
        setUser(meRes.user);
        return meRes.user;
      }
    } catch {
      // 2. Fallback to active BetterAuth session (e.g., after OAuth callback or fresh cookie)
      const exchanged = await exchangeSessionForJwt();
      if (exchanged) return exchanged;
    }

    setUser(null);
    return null;
  }, [exchangeSessionForJwt]);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        await refreshUser();
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [refreshUser]);

  const signIn = async (email: string, password: string): Promise<User> => {
    const result = await authClient.signIn.email({
      email: email.trim(),
      password,
    });

    if (result.error) {
      throw new Error(result.error.message || "Invalid email or password.");
    }

    const syncedUser = await exchangeSessionForJwt();
    if (!syncedUser) {
      throw new Error("Signed in, but failed to establish JWT session.");
    }

    return syncedUser;
  };

  const signUp = async (payload: SignUpPayload): Promise<User> => {
    const result = await authClient.signUp.email({
      name: payload.name.trim(),
      email: payload.email.trim(),
      password: payload.password,
      requestedRole: payload.role,
    } as Parameters<typeof authClient.signUp.email>[0]);

    if (result.error) {
      throw new Error(result.error.message || "Registration failed.");
    }

    const syncedUser = await exchangeSessionForJwt();
    if (!syncedUser) {
      throw new Error("Account created, but failed to establish session.");
    }

    return syncedUser;
  };

  const signInWithGoogle = async () => {
    const callbackURL =
      typeof window !== "undefined" ? `${window.location.origin}/` : "/";
    const result = await authClient.signIn.social({
      provider: "google",
      callbackURL,
    });
    if (result?.error) {
      throw new Error(
        result.error.message || "Google sign-in is not configured on this server."
      );
    }
  };

  const signOut = async () => {
    try {
      await Promise.allSettled([
        authClient.signOut(),
        apiFetch("/api/jwt/logout", { method: "POST" }),
      ]);
    } finally {
      setStoredToken(null);
      setBetterAuthToken(null);
      setUser(null);
      toast.success("Signed out successfully.");
    }
  };

  const updateLocalUser = (patch: Partial<User>) => {
    setUser((prev) => (prev ? { ...prev, ...patch } : prev));
  };

  const toggleBookmark = async (tuitionId: string): Promise<boolean> => {
    if (!user) {
      toast.error("Please sign in as a student to bookmark tuitions.");
      return false;
    }
    if (user.role !== "student") {
      toast.error("Only student accounts can bookmark tuitions.");
      return false;
    }

    const res = await apiFetch<{
      success: boolean;
      bookmarked: boolean;
      bookmarkedTuitions: string[];
      message: string;
    }>(`/api/users/bookmarks/${tuitionId}`, {
      method: "POST",
    });

    updateLocalUser({ bookmarkedTuitions: res.bookmarkedTuitions });
    toast.success(res.message);
    return res.bookmarked;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signIn,
        signUp,
        signInWithGoogle,
        signOut,
        refreshUser,
        updateLocalUser,
        toggleBookmark,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }
  return ctx;
}
