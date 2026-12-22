"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { DEMO_SESSION_STORAGE_KEY } from "@/lib/demo-marketplace";
import { UserRole, type AuthCapabilities, type SessionUser } from "@/lib/auth/types";

export type DemoSwitchTarget =
  | "customer"
  | "provider"
  | "pending-provider"
  | "admin";

const DEMO_SWITCH_ACCOUNTS: Record<
  DemoSwitchTarget,
  { email: string; pw: string; intendedRole: UserRole; fallbackDest: string }
> = {
  customer: {
    email: "customer@nearfix.test",
    pw: "Nearfix123!",
    intendedRole: UserRole.CUSTOMER,
    fallbackDest: "/customer/dashboard",
  },
  provider: {
    email: "provider@nearfix.test",
    pw: "Nearfix123!",
    intendedRole: UserRole.PROVIDER,
    fallbackDest: "/provider/dashboard",
  },
  "pending-provider": {
    email: "pending@nearfix.demo",
    pw: "Nearfix123!",
    intendedRole: UserRole.PROVIDER,
    fallbackDest: "/provider/application-status",
  },
  admin: {
    email: "admin@nearfix.test",
    pw: "NearfixAdmin123!",
    intendedRole: UserRole.ADMIN,
    fallbackDest: "/admin/dashboard",
  },
};

interface AuthContextValue {
  user: SessionUser | null;
  capabilities: AuthCapabilities;
  loading: boolean;
  refreshSession: () => Promise<SessionUser | null>;
  logout: (redirectTo?: string) => Promise<void>;
  switchDemoRole: (
    target: DemoSwitchTarget,
    nextPath?: string,
  ) => Promise<{ ok: boolean; error?: string }>;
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

function saveDemoSessionMeta(user: SessionUser | null): void {
  if (typeof window === "undefined") return;
  try {
    if (!user) {
      window.sessionStorage.removeItem(DEMO_SESSION_STORAGE_KEY);
      return;
    }
    window.sessionStorage.setItem(
      DEMO_SESSION_STORAGE_KEY,
      JSON.stringify({
        demoUserId: user.id,
        role: user.role.toLowerCase(),
        displayName: user.fullName,
        demoSessionState: "active",
        isDemo: true,
        createdAt: new Date().toISOString(),
      }),
    );
  } catch {
    // ignore
  }
}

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
        saveDemoSessionMeta(null);
        return null;
      }
      const data = (await res.json()) as {
        user: SessionUser | null;
        capabilities?: AuthCapabilities;
      };
      setUser(data.user ?? null);
      if (data.capabilities) {
        setCapabilities(data.capabilities);
        if (data.capabilities.demoMode) saveDemoSessionMeta(data.user ?? null);
      }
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
        // Clear ONLY active session metadata — preserve local demo bookings & marketplace data!
        saveDemoSessionMeta(null);
        router.push(redirectTo);
        router.refresh();
      }
    },
    [router],
  );

  const switchDemoRole = React.useCallback(
    async (target: DemoSwitchTarget, nextPath?: string) => {
      const cfg = DEMO_SWITCH_ACCOUNTS[target];
      try {
        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({
            email: cfg.email,
            password: cfg.pw,
            rememberMe: target !== "admin",
            intendedRole: cfg.intendedRole,
            next: nextPath || undefined,
          }),
        });
        const data = (await res.json()) as {
          error?: string;
          destination?: string;
        };
        if (!res.ok) {
          return { ok: false, error: data.error ?? "Demo sign-in unavailable." };
        }
        await refreshSession();
        router.push(data.destination ?? cfg.fallbackDest);
        router.refresh();
        return { ok: true };
      } catch {
        return { ok: false, error: "Network error switching demo role." };
      }
    },
    [refreshSession, router],
  );

  const value = React.useMemo<AuthContextValue>(
    () => ({
      user,
      capabilities,
      loading,
      refreshSession,
      logout,
      switchDemoRole,
    }),
    [user, capabilities, loading, refreshSession, logout, switchDemoRole],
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
