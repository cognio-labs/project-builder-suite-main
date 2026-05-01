import React, { createContext, useContext, ReactNode } from "react";

type User = { id?: string; email?: string | null } | null;

type AuthContextValue = {
  user: User;
  signIn: (email?: string, password?: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const value: AuthContextValue = {
    user: { email: "guest@example.com" },
    signIn: async () => {},
    signOut: async () => {},
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    // Provide a fallback so imports don't break if provider is not used
    return {
      user: { email: "guest@example.com" },
      signIn: async () => {},
      signOut: async () => {},
    };
  }
  return ctx;
};

export default AuthProvider;
