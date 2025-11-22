import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { authService } from '../services/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AuthContextType {
  isAuthenticated: boolean;
  user: any | null;
  login: (data: { phone: string; password: string }) => Promise<void>;
  register: (data: { name: string; phone: string; password: string; email?: string }) => Promise<void>;
  logout: () => Promise<void>;
  loading: boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      const userJson = await AsyncStorage.getItem('user');
      if (token && userJson) {
        setUser(JSON.parse(userJson));
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error('Error checking auth:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (data: { phone: string; password: string }) => {
    const response = await authService.login(data);
    if (response.success) {
      setUser(response.user);
      setIsAuthenticated(true);
    } else {
      throw new Error(response.error);
    }
  };

  const register = async (data: { name: string; phone: string; password: string; email?: string }) => {
    const response = await authService.register(data);
    if (response.success) {
      setUser(response.user);
      setIsAuthenticated(true);
    } else {
      throw new Error(response.error);
    }
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};