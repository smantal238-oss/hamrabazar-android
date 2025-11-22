import React, { useState } from 'react';
import { View, TouchableOpacity, Image, StyleSheet, ActivityIndicator, Text, Alert, Platform } from 'react-native';
import { useImagePicker, ImagePickerResult } from '../hooks/useImagePicker';

interface ImagePickerProps {
  onImageSelected: (image: ImagePickerResult) => void;
}

export default function ImagePickerComponent({ onImageSelected }: ImagePickerProps) {
  const { loading, showImagePicker } = useImagePicker();
  const [selectedImages, setSelectedImages] = useState<ImagePickerResult[]>([]);

  const handlePick = async () => {
    try {
      const result = await showImagePicker();
      if (result) {
        if (selectedImages.length >= 5) {
          Alert.alert('محدودیت تعداد', 'حداکثر ۵ تصویر می‌توانید انتخاب کنید');
          return;
        }
        const newImages = [...selectedImages, result];
        setSelectedImages(newImages);
        onImageSelected(result); // For backward compatibility, send last selected image
      }
    } catch (error) {
      Alert.alert('خطا', 'انتخاب تصویر با مشکل مواجه شد');
    }
  };

  const removeImage = (index: number) => {
    const newImages = selectedImages.filter((_, i) => i !== index);
    setSelectedImages(newImages);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.pickButton, loading && styles.pickButtonDisabled]}
        onPress={handlePick}
        disabled={loading}
      >
        <Text style={styles.pickButtonText}>
          {loading ? 'در حال بارگذاری...' : '📷 انتخاب تصویر'}
        </Text>
      </TouchableOpacity>

      {selectedImages.length > 0 && (
        <View style={styles.imagesContainer}>
          <Text style={styles.imagesTitle}>
            تصاویر انتخاب شده ({selectedImages.length}/۵)
          </Text>
          <View style={styles.imagesGrid}>
            {selectedImages.map((image, index) => (
              <View key={index} style={styles.imageWrapper}>
                <Image source={{ uri: image.uri }} style={styles.image} />
                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => removeImage(index)}
                >
                  <Text style={styles.removeButtonText}>✕</Text>
                </TouchableOpacity>
                {index === 0 && (
                  <View style={styles.mainImageBadge}>
                    <Text style={styles.mainImageText}>اصلی</Text>
                  </View>
                )}
              </View>
            ))}
          </View>
        </View>
      )}

      {selectedImages.length === 0 && (
        <View style={styles.placeholder}>
          <Text style={styles.placeholderIcon}>📷</Text>
          <Text style={styles.placeholderText}>هیچ تصویری انتخاب نشده</Text>
          <Text style={styles.placeholderSubtext}>
            تصاویر باکیفیت انتخاب کنید تا آگهی شما بیشتر دیده شود
          </Text>
        </View>
      )}

      {loading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#2196F3" />
          <Text style={styles.loadingText}>در حال پردازش تصویر...</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
  },
  pickButton: {
    backgroundColor: '#f3f4f6',
    borderWidth: 2,
    borderColor: '#d1d5db',
    borderStyle: 'dashed',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pickButtonDisabled: {
    opacity: 0.6,
  },
  pickButtonText: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '500',
  },
  imagesContainer: {
    marginTop: 15,
  },
  imagesTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'right',
    color: '#333',
  },
  imagesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  imageWrapper: {
    position: 'relative',
    width: 80,
    height: 80,
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  removeButton: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#dc2626',
    borderRadius: 10,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  mainImageBadge: {
    position: 'absolute',
    bottom: -5,
    left: -5,
    backgroundColor: '#059669',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  mainImageText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  placeholder: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f9fafb',
    borderRadius: 12,
    marginTop: 15,
  },
  placeholderIcon: {
    fontSize: 48,
    marginBottom: 10,
    opacity: 0.5,
  },
  placeholderText: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 5,
  },
  placeholderSubtext: {
    fontSize: 12,
    color: '#9ca3af',
    textAlign: 'center',
    lineHeight: 18,
  },
  loadingContainer: {
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 14,
    color: '#6b7280',
  },
});