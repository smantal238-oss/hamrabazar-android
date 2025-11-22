import React, { useState, useEffect } from 'react';
import { Image, View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { provincesService } from '../services/provinces';

interface ProvinceImageLoaderProps {
  provinceName: string;
  style?: any;
  fallbackIcon?: string;
  showName?: boolean;
}

export const ProvinceImageLoader: React.FC<ProvinceImageLoaderProps> = ({
  provinceName,
  style,
  fallbackIcon = '🏛️',
  showName = false
}) => {
  const [imageUrl, setImageUrl] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    loadProvinceImage();
  }, [provinceName]);

  const loadProvinceImage = async () => {
    try {
      setLoading(true);
      setError(false);
      const url = await provincesService.getProvinceImage(provinceName);
      setImageUrl(url);
    } catch (err) {
      console.error('خطا در بارگذاری عکس ولایت:', err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const handleImageError = () => {
    setError(true);
    setLoading(false);
  };

  if (loading) {
    return (
      <View style={[styles.container, style]}>
        <ActivityIndicator size="small" color="#3b82f6" />
        {showName && (
          <Text style={styles.provinceName}>
            {provincesService.getProvinceNameInFarsi(provinceName)}
          </Text>
        )}
      </View>
    );
  }

  if (error || !imageUrl) {
    return (
      <View style={[styles.container, styles.fallbackContainer, style]}>
        <Text style={styles.fallbackIcon}>{fallbackIcon}</Text>
        {showName && (
          <Text style={styles.provinceName}>
            {provincesService.getProvinceNameInFarsi(provinceName)}
          </Text>
        )}
      </View>
    );
  }

  return (
    <View style={[styles.container, style]}>
      <Image
        source={{ uri: imageUrl }}
        style={styles.image}
        onError={handleImageError}
        resizeMode="cover"
      />
      {showName && (
        <View style={styles.nameOverlay}>
          <Text style={styles.provinceName}>
            {provincesService.getProvinceNameInFarsi(provinceName)}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#f3f4f6',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  fallbackContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e5e7eb',
  },
  fallbackIcon: {
    fontSize: 32,
    marginBottom: 4,
  },
  nameOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  provinceName: {
    fontSize: 12,
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});