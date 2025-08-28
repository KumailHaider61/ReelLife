"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { User, UserRole } from "@/lib/types";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (username: string, password: string) => User | null;
  signup: (name: string, username:string, password: string, role: UserRole) => User | null;
  logout: () => void;
  updateUser: (updatedUser: User) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Dummy user data for simulation
const DUMMY_USERS = "dummy_users_reellife";
const SESSION_KEY = "reellife_session";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Initialize dummy users if not present
    if (!localStorage.getItem(DUMMY_USERS)) {
      localStorage.setItem(DUMMY_USERS, JSON.stringify([]));
    }
    
    try {
      const session = localStorage.getItem(SESSION_KEY);
      if (session) {
        setUser(JSON.parse(session));
      }
    } catch (error) {
      console.error("Failed to parse user session", error);
      localStorage.removeItem(SESSION_KEY);
    }
    setLoading(false);
  }, []);

  const login = (username: string, password: string): User | null => {
    const users: (User & {password: string})[] = JSON.parse(localStorage.getItem(DUMMY_USERS) || '[]');
    const foundUser = users.find(u => u.username === username && u.password === password);
    if (foundUser) {
      const { password, ...userToStore } = foundUser;
      localStorage.setItem(SESSION_KEY, JSON.stringify(userToStore));
      setUser(userToStore);
      return userToStore;
    }
    return null;
  };

  const signup = (name: string, username: string, password: string, role: UserRole): User | null => {
    const users: (User & {password: string})[] = JSON.parse(localStorage.getItem(DUMMY_USERS) || '[]');
    if (users.some(u => u.username === username)) {
      return null; // Username already exists
    }
    const newUser: User = {
      id: `user_${Date.now()}`,
      name,
      username,
      role,
      avatar: `https://i.pravatar.cc/150?u=${username}`,
    };
    const newUserWithPassword = { ...newUser, password };
    users.push(newUserWithPassword);
    localStorage.setItem(DUMMY_USERS, JSON.stringify(users));
    localStorage.setItem(SESSION_KEY, JSON.stringify(newUser));
    setUser(newUser);
    return newUser;
  };
  
  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
    router.push("/");
  };
  
  const updateUser = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem(SESSION_KEY, JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
