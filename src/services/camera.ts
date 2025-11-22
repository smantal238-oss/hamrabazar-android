import * as ImagePicker from 'expo-image-picker';
import { Alert } from 'react-native';

export const cameraService = {
  async requestCameraPermission(): Promise<boolean> {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('خطا', 'برای استفاده از دوربین مجوز لازم است');
      return false;
    }
    return true;
  },

  async takePhoto(): Promise<{ uri: string; type: string; name: string } | null> {
    try {
      const hasPermission = await cameraService.requestCameraPermission();
      if (!hasPermission) return null;

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        return {
          uri: result.assets[0].uri,
          type: 'image/jpeg',
          name: `photo_${Date.now()}.jpg`,
        };
      }
      return null;
    } catch (error) {
      Alert.alert('خطا', 'مشکل در گرفتن عکس');
      return null;
    }
  },
};