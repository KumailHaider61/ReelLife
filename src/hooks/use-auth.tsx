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
  updateUser: (updatedUser: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// In-memory user data for simulation
let DUMMY_USERS: (User & {password: string})[] = [];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false); // No need to wait for storage
  const router = useRouter();

  const login = (username: string, password: string): User | null => {
    const foundUser = DUMMY_USERS.find(u => u.username === username && u.password === password);
    if (foundUser) {
      const { password, ...userToStore } = foundUser;
      setUser(userToStore);
      return userToStore;
    }
    return null;
  };

  const signup = (name: string, username: string, password: string, role: UserRole): User | null => {
    if (DUMMY_USERS.some(u => u.username === username)) {
      return null; // Username already exists
    }
    const newUser: User = {
      id: `user_${Date.now()}`,
      name: name || username,
      username,
      role,
      avatar: "", // Start with no avatar
      description: "",
    };
    const newUserWithPassword = { ...newUser, password };
    DUMMY_USERS.push(newUserWithPassword);
    setUser(newUser);
    return newUser;
  };
  
  const logout = () => {
    setUser(null);
    router.push("/");
  };
  
  const updateUser = (updatedFields: Partial<User>) => {
    if (!user) return;

    const updatedUser = { ...user, ...updatedFields };
    setUser(updatedUser);
    
    const userIndex = DUMMY_USERS.findIndex(u => u.id === user.id);
    if (userIndex !== -1) {
        const currentUser = DUMMY_USERS[userIndex];
        DUMMY_USERS[userIndex] = { ...currentUser, ...updatedFields };
    }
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
