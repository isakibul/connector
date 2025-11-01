"use client";

import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import api, { AUTH_TOKEN_KEY, AUTH_USER_KEY } from "../lib/api";

export type UserRole = "STUDENT" | "ADMIN";

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: UserRole;
}

interface AuthContextValue {
  user: AuthUser | null;
  hydrated: boolean;
  setSession: (token: string, user: AuthUser) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  hydrated: false,
  setSession: () => {},
  logout: () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [hydrated, setHydrated] = useState<boolean>(false);

  useEffect(() => {
    try {
      const token = window.localStorage.getItem(AUTH_TOKEN_KEY);
      const rawUser = window.localStorage.getItem(AUTH_USER_KEY);
      if (token && rawUser) {
        setUser(JSON.parse(rawUser) as AuthUser);
        api
          .get<{ data: AuthUser }>("/api/auth/me")
          .then((res) => {
            if (res.data.data) {
              setUser(res.data.data);
              window.localStorage.setItem(
                AUTH_USER_KEY,
                JSON.stringify(res.data.data)
              );
            }
          })
          .catch(() => {
            window.localStorage.removeItem(AUTH_TOKEN_KEY);
            window.localStorage.removeItem(AUTH_USER_KEY);
            setUser(null);
          });
      }
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  const setSession = (token: string, nextUser: AuthUser) => {
    window.localStorage.setItem(AUTH_TOKEN_KEY, token);
    window.localStorage.setItem(AUTH_USER_KEY, JSON.stringify(nextUser));
    setUser(nextUser);
  };

  const logout = () => {
    window.localStorage.removeItem(AUTH_TOKEN_KEY);
    window.localStorage.removeItem(AUTH_USER_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, hydrated, setSession, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
