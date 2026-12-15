"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import type { AuthCapabilities, SessionUser } from "@/lib/auth/types";

interface AuthContextValue {
  user: SessionUser | null;
  capabilities: AuthCapabilities;
  loading: boolean;
  refreshSession: () => Promise<SessionUser | null>;
  logout: (redirectTo?: string) => Promise<void>;
}

const DEFAULT_CAPABILITIES: AuthCapabilities = {
  demoMode: false,
  databaseConfigured: true,
  googleOAuthConfigured: false,
  emailDeliveryConfigured: false,
  smsOtpConfigured: false,
  blobStorageConfigured: false,
};

const AuthContext = React.createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [user, setUser] = React.useState<SessionUser | null>(null);
  const [capabilities, setCapabilities] =
    React.useState<AuthCapabilities>(DEFAULT_CAPABILITIES);
  const [loading, setLoading] = React.useState(true);

  const refreshSession = React.useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });
      if (!res.ok) {
        setUser(null);
        return null;
      }
      const data = (await res.json()) as {
        user: SessionUser | null;
        capabilities?: AuthCapabilities;
      };
      setUser(data.user ?? null);
      if (data.capabilities) setCapabilities(data.capabilities);
      return data.user ?? null;
    } catch {
      setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    void refreshSession();
  }, [refreshSession]);

  const logout = React.useCallback(
    async (redirectTo = "/") => {
      try {
        await fetch("/api/auth/logout", {
          method: "POST",
          credentials: "include",
        });
      } finally {
        setUser(null);
        router.push(redirectTo);
        router.refresh();
      }
    },
    [router],
  );

  const value = React.useMemo<AuthContextValue>(
    () => ({
      user,
      capabilities,
      loading,
      refreshSession,
      logout,
    }),
    [user, capabilities, loading, refreshSession, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = React.useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}
