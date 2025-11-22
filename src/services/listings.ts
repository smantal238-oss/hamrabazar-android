import api from './api';

export interface ListingData {
  title: string;
  description: string;
  price: number;
  category: string;
  city: string;
  images?: string[];
}

export interface ListingResponse {
  success: boolean;
  data?: any;
  error?: string;
}

export const listingsService = {
  async getListings(): Promise<ListingResponse> {
    try {
      const response = await api.get('/listings');
      return {
        success: true,
        data: response.data,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.error || 'خطا در گرفتن آگهیها',
      };
    }
  },

  async createListing(data: ListingData): Promise<ListingResponse> {
    try {
      const response = await api.post('/listings', data);
      return {
        success: true,
        data: response.data,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.error || 'خطا در ایجاد آگهی',
      };
    }
  },
};