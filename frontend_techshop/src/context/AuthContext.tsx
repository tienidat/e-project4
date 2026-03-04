import React, { useCallback, useEffect, useState, createContext, useContext } from 'react';
import { User } from '../types';
import { setAuth, clearAuth, getStoredUser } from '../api/client';

interface AuthContextType {
  currentUser: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (name: string, email: string, phone: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function toUser(data: any): User {
  return {
    id: String(data.id),
    name: data.name,
    email: data.email,
    phone: data.phone || '',
    address: data.address || '',
    role: (data.role || 'user').toLowerCase() as 'user' | 'admin',
    isLocked: Boolean(data.isLocked),
    createdAt: data.createdAt ? new Date(data.createdAt).toISOString().split('T')[0] : '',
  };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = getStoredUser();
    if (stored) {
      setCurrentUser(toUser(stored));
    }
  }, []);

  const isAuthenticated = currentUser !== null;
  const isAdmin = currentUser?.role === 'admin';

  const login = useCallback(async (email: string, password: string) => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:8080/api'}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.message || 'Đăng nhập thất bại' };
      }
      const authData = data.data || data;
      if (!authData.token) {
        return { success: false, error: data.message || 'Đăng nhập thất bại' };
      }
      const user = toUser(authData);
      if (user.isLocked) {
        return { success: false, error: 'Tài khoản đã bị khóa' };
      }
      setAuth(authData.token, user);
      setCurrentUser(user);
      return { success: true };
    } catch (e: any) {
      return { success: false, error: e.message || 'Lỗi kết nối. Kiểm tra backend đã chạy chưa.' };
    }
  }, []);

  const register = useCallback(async (name: string, email: string, phone: string, password: string) => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:8080/api'}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.message || 'Đăng ký thất bại' };
      }
      const authData = data.data || data;
      if (!authData.token) {
        return { success: false, error: data.message || 'Đăng ký thất bại' };
      }
      const user = toUser(authData);
      setAuth(authData.token, user);
      setCurrentUser(user);
      return { success: true };
    } catch (e: any) {
      return { success: false, error: e.message || 'Lỗi kết nối. Kiểm tra backend đã chạy chưa.' };
    }
  }, []);

  const logout = useCallback(() => {
    clearAuth();
    setCurrentUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ currentUser, isAuthenticated, isAdmin, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
