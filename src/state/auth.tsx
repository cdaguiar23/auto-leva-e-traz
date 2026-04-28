import React, { createContext, useContext, useMemo, useState } from "react";

export type User = {
  name: string;
  email: string;
};

export type AuthStatus = "signed_out" | "signed_in";

type AuthContextValue = {
  status: AuthStatus;
  user: User | null;
  signIn: (params: { email: string; password: string }) => void;
  signUp: (params: { name: string; email: string; password: string }) => void;
  updateUser: (patch: Partial<User>) => void;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<AuthStatus>("signed_out");
  const [user, setUser] = useState<User | null>(null);

  const value = useMemo<AuthContextValue>(
    () => ({
      status,
      user,
      signIn: ({ email, password }) => {
        const cleanEmail = email.trim().toLowerCase();
        if (!cleanEmail || !password) throw new Error("Preencha e-mail e senha.");
        if (!isValidEmail(cleanEmail)) throw new Error("E-mail inválido.");

        setUser({ name: "Ricardo Oliveira", email: cleanEmail });
        setStatus("signed_in");
      },
      signUp: ({ name, email, password }) => {
        const cleanName = name.trim();
        const cleanEmail = email.trim().toLowerCase();
        if (!cleanName) throw new Error("Informe seu nome.");
        if (!cleanEmail || !password) throw new Error("Preencha e-mail e senha.");
        if (!isValidEmail(cleanEmail)) throw new Error("E-mail inválido.");
        if (password.length < 6) throw new Error("A senha deve ter pelo menos 6 caracteres.");

        setUser({ name: cleanName, email: cleanEmail });
        setStatus("signed_in");
      },
      signOut: () => {
        setUser(null);
        setStatus("signed_out");
      },
      updateUser: (patch) => {
        setUser((prev) => (prev ? { ...prev, ...patch } : prev));
      }
    }),
    [status, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
