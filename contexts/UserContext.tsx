"use client";

import { ReactNode, createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

type UserType = {
  id?: number;
  name: string;
  number: string;
  email: string;
  role: "user" | "admin" | "agent";
  balance?: number;
  password: string;
};

type AuthContextType = {
  user: UserType | null;
  setUser: (user: UserType | null) => void;
  isLoggedIn: boolean;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  setUser: () => {},
  isLoggedIn: false,
  logout: () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUserState] = useState<UserType | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const router = useRouter();

  // Wrapper to sync with sessionStorage
  const setUser = (user: UserType | null) => {
    if (user) {
      sessionStorage.setItem("auth_user", JSON.stringify(user));
    } else {
      sessionStorage.removeItem("auth_user");
    }
    setUserState(user);
  };

  // Load user from sessionStorage on first load
  useEffect(() => {
    const storedUser = sessionStorage.getItem("auth_user");
    if (storedUser) {
      setUserState(JSON.parse(storedUser));
    }
  }, []);

  // Keep isLoggedIn in sync
  useEffect(() => {
    setIsLoggedIn(!!user);
  }, [user]);

  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
    router.push('/');
  };

  return (
    <AuthContext.Provider value={{ user, setUser, isLoggedIn, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useUser = () => useContext(AuthContext);
