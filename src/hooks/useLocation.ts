import { useState } from 'react';
import { locationService, LocationData } from '../services/location';

export const useLocation = () => {
  const [location, setLocation] = useState<LocationData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchLocation = async () => {
    try {
      setLoading(true);
      setError(null);
      const loc = await locationService.getCurrentLocation();
      if (loc) {
        setLocation(loc);
      } else {
        setError('نتوانست موقعیت را پیدا کند');
      }
    } catch (err) {
      setError('خطا در گرفتن موقعیت');
    } finally {
      setLoading(false);
    }
  };

  return { location, loading, error, fetchLocation };
};