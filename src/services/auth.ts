import api from './api';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface LoginData {
  phone: string;
  password: string;
}

export interface RegisterData {
  name: string;
  phone: string;
  password: string;
  email?: string;
}

export interface AuthResponse {
  success: boolean;
  token?: string;
  refreshToken?: string;
  user?: any;
  error?: string;
}

// Test users for demo
const TEST_USERS = [
  {
    id: '1',
    name: 'احمد محمدی',
    phone: '0701234567',
    email: 'ahmad@test.com',
    password: '123456'
  },
  {
    id: '2', 
    name: 'فاطمه احمدی',
    phone: '0789876543',
    email: 'fatima@test.com',
    password: 'test123'
  }
];

export const authService = {
  async login(data: LoginData): Promise<AuthResponse> {
    try {
      // Check test users first
      const testUser = TEST_USERS.find(user => 
        user.phone === data.phone && user.password === data.password
      );
      
      if (testUser) {
        const token = 'test_token_' + Date.now();
        const user = { ...testUser };
        delete user.password;
        
        await AsyncStorage.setItem('token', token);
        await AsyncStorage.setItem('user', JSON.stringify(user));
        
        return {
          success: true,
          token,
          user
        };
      }
      
      // Try real API if test user not found
      const response = await api.post('/auth/login', data);
      
      if (response.data.success && response.data.token) {
        await AsyncStorage.setItem('token', response.data.token);
        if (response.data.refreshToken) {
          await AsyncStorage.setItem('refreshToken', response.data.refreshToken);
        }
        await AsyncStorage.setItem('user', JSON.stringify(response.data.user));
      }
      
      return response.data;
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.error || 'شماره تلفن یا رمز عبور اشتباه است',
      };
    }
  },

  async register(data: RegisterData): Promise<AuthResponse> {
    try {
      // Check if phone already exists in test users
      const existingUser = TEST_USERS.find(user => user.phone === data.phone);
      if (existingUser) {
        return {
          success: false,
          error: 'این شماره تلفن قبلاً ثبت شده است'
        };
      }
      
      // Create new test user
      const newUser = {
        id: (TEST_USERS.length + 1).toString(),
        name: data.name,
        phone: data.phone,
        email: data.email || '',
        password: data.password
      };
      
      TEST_USERS.push(newUser);
      
      const token = 'test_token_' + Date.now();
      const user = { ...newUser };
      delete user.password;
      
      await AsyncStorage.setItem('token', token);
      await AsyncStorage.setItem('user', JSON.stringify(user));
      
      return {
        success: true,
        token,
        user
      };
      
    } catch (error: any) {
      return {
        success: false,
        error: 'خطا در ثبتنام',
      };
    }
  },

  async logout(): Promise<void> {
    await AsyncStorage.removeItem('token');
    await AsyncStorage.removeItem('refreshToken');
    await AsyncStorage.removeItem('user');
  },

  async getCurrentUser(): Promise<any | null> {
    const userJson = await AsyncStorage.getItem('user');
    return userJson ? JSON.parse(userJson) : null;
  },

  async refreshToken(): Promise<string | null> {
    try {
      const refreshToken = await AsyncStorage.getItem('refreshToken');
      if (!refreshToken) return null;
      
      const response = await api.post('/auth/refresh', { refreshToken });
      const newToken = response.data.token;
      
      await AsyncStorage.setItem('token', newToken);
      return newToken;
    } catch (error) {
      await authService.logout();
      return null;
    }
  },

  // Get test users for demo
  getTestUsers() {
    return TEST_USERS.map(user => ({
      name: user.name,
      phone: user.phone,
      email: user.email
    }));
  }
};