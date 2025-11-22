import * as Location from 'expo-location';
import { Alert } from 'react-native';

export interface LocationData {
  latitude: number;
  longitude: number;
  city?: string;
}

export const locationService = {
  async requestLocationPermission(): Promise<boolean> {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('خطا', 'برای دسترسی به موقعیت مکانی مجوز لازم است');
      return false;
    }
    return true;
  },

  async getCurrentLocation(): Promise<LocationData | null> {
    try {
      const hasPermission = await locationService.requestLocationPermission();
      if (!hasPermission) return null;

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      const [address] = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });

      return {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        city: address.city || address.region || 'نامشخص',
      };
    } catch (error) {
      Alert.alert('خطا', 'مشکل در گرفتن موقعیت');
      return null;
    }
  },
};