import { useState, useEffect } from 'react';
import { provincesService, ProvinceImage } from '../services/provinces';

export const useProvinceImages = () => {
  const [provinces, setProvinces] = useState<ProvinceImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadProvinceImages();
  }, []);

  const loadProvinceImages = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await provincesService.getProvinceImages();
      setProvinces(response.provinces);
    } catch (err) {
      console.error('خطا در بارگذاری عکسهای ولایات:', err);
      setError('خطا در بارگذاری عکسهای ولایات');
    } finally {
      setLoading(false);
    }
  };

  const getProvinceImageUrl = (provinceName: string): string => {
    const province = provinces.find(p => p.name === provinceName);
    return province?.staticUrl || `http://31.97.73.248:8443/png/${provinceName}.png`;
  };

  const refreshImages = () => {
    loadProvinceImages();
  };

  return {
    provinces,
    loading,
    error,
    getProvinceImageUrl,
    refreshImages
  };
};