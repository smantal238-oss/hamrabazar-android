import { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { Alert, Platform } from 'react-native';

export interface ImagePickerResult {
  uri: string;
  type: string;
  name: string;
}

export const useImagePicker = () => {
  const [loading, setLoading] = useState(false);

  const pickFromCamera = async (): Promise<ImagePickerResult | null> => {
    try {
      setLoading(true);
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('خطا', 'مجوز دوربین لازم است');
        return null;
      }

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
          name: `camera_${Date.now()}.jpg`,
        };
      }
      return null;
    } catch (error) {
      Alert.alert('خطا', 'مشکل در دوربین');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const pickFromGallery = async (): Promise<ImagePickerResult | null> => {
    try {
      setLoading(true);
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('خطا', 'مجوز گالری لازم است');
        return null;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        return {
          uri: result.assets[0].uri,
          type: 'image/jpeg',
          name: `gallery_${Date.now()}.jpg`,
        };
      }
      return null;
    } catch (error) {
      Alert.alert('خطا', 'مشکل در گالری');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const showImagePicker = async (): Promise<ImagePickerResult | null> => {
    if (Platform.OS === 'web') {
      return await pickFromGallery();
    }
    
    return new Promise((resolve) => {
      Alert.alert(
        'انتخاب عکس',
        'از کجا عکس انتخاب کنید؟',
        [
          { text: 'لغو', style: 'cancel', onPress: () => resolve(null) },
          { text: 'دوربین', onPress: async () => resolve(await pickFromCamera()) },
          { text: 'گالری', onPress: async () => resolve(await pickFromGallery()) },
        ]
      );
    });
  };

  return { loading, pickFromCamera, pickFromGallery, showImagePicker };
};