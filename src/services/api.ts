import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';
import { offlineService } from './offline';

const BASE_URL = 'http://31.97.73.248:8443/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000, // Increased for poor connections
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  async (config) => {
    // Check if online for non-GET requests
    const isOnline = await offlineService.isOnline();

    if (!isOnline && config.method !== 'get') {
      // Queue action for when online
      await offlineService.addPendingAction({
        type: config.method === 'post' ? 'create_listing' :
              config.method === 'put' ? 'update_listing' :
              config.method === 'delete' ? 'delete_listing' : 'send_message',
        data: config.data
      });

      // For offline mode, throw an error that will be caught by the caller
      throw new Error('OFFLINE_MODE: Action queued for when online');
    }

    const token = await AsyncStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        const refreshToken = await AsyncStorage.getItem('refreshToken');
        if (!refreshToken) throw new Error('No refresh token');
        
        const response = await axios.post(`${BASE_URL}/auth/refresh`, { refreshToken });
        const newToken = response.data.token;
        
        await AsyncStorage.setItem('token', newToken);
        
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        await AsyncStorage.removeItem('token');
        await AsyncStorage.removeItem('refreshToken');
        await AsyncStorage.removeItem('user');
        Alert.alert('خطا', 'توکن نامعتبر - لطفاً دوباره وارد شوید');
      }
    }
    
    const errorMessage = error.response?.data?.error || 'خطای سرور';
    Alert.alert('خطا', errorMessage);
    
    return Promise.reject(error);
  }
);

export default api;

export interface ApiError {
  message: string;
  code?: number;
}