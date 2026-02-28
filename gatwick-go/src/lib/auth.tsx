"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { User } from "@supabase/supabase-js";
import { supabase } from "./supabaseClient";

interface AuthContextType {
  user: User | null;
  email: string | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  email: null,
  loading: false,
  signOut: async () => {},
});

export function useAuth() {
  return useContext(AuthContext);
}

// ──────────────────────────────────────────────
// AUTH TOGGLE: set to false to skip all Supabase calls
export const AUTH_ON = false;
// ──────────────────────────────────────────────

async function ensureProfile(user: User) {
  const { data: existing } = await supabase
    .from("profiles")
    .select("id, points")
    .eq("id", user.id)
    .maybeSingle();

  if (!existing) {
    await supabase.from("profiles").insert({
      id: user.id,
      email: user.email,
      points: 0,
    });
    // Seed localStorage with 0 points
    if (typeof window !== "undefined") {
      localStorage.setItem("gatwick-go-points", "0");
    }
  } else {
    // Sync Supabase points → localStorage
    if (typeof window !== "undefined") {
      localStorage.setItem(
        "gatwick-go-points",
        JSON.stringify(existing.points ?? 0)
      );
    }
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(AUTH_ON);

  useEffect(() => {
    // Skip all Supabase calls when auth is off
    if (!AUTH_ON) return;

    // Initial session check
    const init = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        setUser(user);
        await ensureProfile(user);
        // Store user ID so store.ts can sync
        if (typeof window !== "undefined") {
          localStorage.setItem("gatwick-go-user-id", user.id);
        }
      }
      setLoading(false);
    };
    init();

    // Listen for auth state changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      const u = session?.user ?? null;
      setUser(u);
      if (u) {
        await ensureProfile(u);
        if (typeof window !== "undefined") {
          localStorage.setItem("gatwick-go-user-id", u.id);
        }
      } else {
        if (typeof window !== "undefined") {
          localStorage.removeItem("gatwick-go-user-id");
        }
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    if (typeof window !== "undefined") {
      localStorage.removeItem("gatwick-go-user-id");
    }
    window.location.href = "/signin";
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        email: user?.email ?? null,
        loading,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
