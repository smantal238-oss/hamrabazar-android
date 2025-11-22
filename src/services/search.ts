import AsyncStorage from '@react-native-async-storage/async-storage';
import { categories, cities } from '../shared/schema';

export interface SearchFilters {
  query?: string;
  category?: string;
  subcategory?: string;
  city?: string;
  district?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: 'date' | 'price-asc' | 'price-desc' | 'views';
}

export interface SearchResult {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  city: string;
  district?: string;
  images?: string[];
  createdAt: string;
  views: number;
  userName: string;
}

// Mock data for demonstration
const MOCK_LISTINGS: SearchResult[] = [
  {
    id: '1',
    title: 'خودروی تویوتا کمری ۲۰۱۸ مدل',
    description: 'خودروی تویوتا کمری مدل ۲۰۱۸ در وضعیت عالی، بیمه نامه دارد، رنگ متالیک',
    price: 250000,
    category: 'cars',
    city: '10', // Kabul
    district: '1007', // Kabul district
    images: ['🚗'],
    createdAt: '2024-01-15',
    views: 245,
    userName: 'احمد محمدی'
  },
  {
    id: '2',
    title: 'آپارتمان ۳ خوابه در شهرک غرب',
    description: 'آپارتمان ۳ خوابه در شهرک غرب کابل، آسانسور دارد، پارکینگ، امنیت بالا',
    price: 450000,
    category: 'apartments',
    city: '10',
    district: '1007',
    images: ['🏠'],
    createdAt: '2024-01-14',
    views: 189,
    userName: 'فاطمه احمدی'
  },
  {
    id: '3',
    title: 'گوشی آیفون ۱۳ پرومکس',
    description: 'گوشی آیفون ۱۳ پرومکس ۲۵۶ گیگ، نو، با گارانتی معتبر',
    price: 80000,
    category: 'phones',
    city: '24', // Herat
    images: ['📱'],
    createdAt: '2024-01-13',
    views: 156,
    userName: 'محمد رضا'
  },
  {
    id: '4',
    title: 'موتورسیکلت هوندا CB150R',
    description: 'موتورسیکلت هوندا CB150R مدل ۲۰۱۹، کارکرد کم، در وضعیت عالی',
    price: 120000,
    category: 'motorcycles',
    city: '31', // Kandahar
    images: ['🏍️'],
    createdAt: '2024-01-12',
    views: 98,
    userName: 'علی احمد'
  },
  {
    id: '5',
    title: 'لپ تاپ ایسوس ROG',
    description: 'لپ تاپ ایسوس ROG برای بازی، Core i7، RTX 3060، ۱۶GB RAM',
    price: 180000,
    category: 'laptops',
    city: '3', // Kunduz
    images: ['💻'],
    createdAt: '2024-01-11',
    views: 234,
    userName: 'سارا محمدی'
  }
];

export const searchService = {
  // Search listings with filters
  async searchListings(filters: SearchFilters): Promise<{ results: SearchResult[], total: number }> {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));

      let filteredResults = [...MOCK_LISTINGS];

      // Apply text search
      if (filters.query) {
        const query = filters.query.toLowerCase();
        filteredResults = filteredResults.filter(listing =>
          listing.title.toLowerCase().includes(query) ||
          listing.description.toLowerCase().includes(query)
        );
      }

      // Apply category filter
      if (filters.category) {
        filteredResults = filteredResults.filter(listing => listing.category === filters.category);
      }

      // Apply city filter
      if (filters.city) {
        filteredResults = filteredResults.filter(listing => listing.city === filters.city);
      }

      // Apply district filter
      if (filters.district) {
        filteredResults = filteredResults.filter(listing => listing.district === filters.district);
      }

      // Apply price filters
      if (filters.minPrice !== undefined) {
        filteredResults = filteredResults.filter(listing => listing.price >= filters.minPrice!);
      }
      if (filters.maxPrice !== undefined) {
        filteredResults = filteredResults.filter(listing => listing.price <= filters.maxPrice!);
      }

      // Apply sorting
      if (filters.sortBy) {
        switch (filters.sortBy) {
          case 'date':
            filteredResults.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
            break;
          case 'price-asc':
            filteredResults.sort((a, b) => a.price - b.price);
            break;
          case 'price-desc':
            filteredResults.sort((a, b) => b.price - a.price);
            break;
          case 'views':
            filteredResults.sort((a, b) => b.views - a.views);
            break;
        }
      }

      // Save search history
      if (filters.query) {
        await this.saveSearchHistory(filters.query);
      }

      return {
        results: filteredResults,
        total: filteredResults.length
      };
    } catch (error) {
      console.error('Search error:', error);
      return { results: [], total: 0 };
    }
  },

  // Get search suggestions
  async getSearchSuggestions(query: string): Promise<string[]> {
    try {
      if (!query || query.length < 2) return [];

      const suggestions = new Set<string>();

      // Add matching titles
      MOCK_LISTINGS.forEach(listing => {
        if (listing.title.toLowerCase().includes(query.toLowerCase())) {
          suggestions.add(listing.title);
        }
      });

      // Add category names
      categories.forEach(category => {
        if (category.nameFA.toLowerCase().includes(query.toLowerCase())) {
          suggestions.add(category.nameFA);
        }
      });

      // Add city names
      cities.forEach(city => {
        if (city.nameFA.toLowerCase().includes(query.toLowerCase())) {
          suggestions.add(city.nameFA);
        }
      });

      return Array.from(suggestions).slice(0, 5);
    } catch (error) {
      console.error('Suggestions error:', error);
      return [];
    }
  },

  // Save search history
  async saveSearchHistory(query: string): Promise<void> {
    try {
      const history = await this.getSearchHistory();
      const newHistory = [query, ...history.filter(item => item !== query)].slice(0, 10);
      await AsyncStorage.setItem('search_history', JSON.stringify(newHistory));
    } catch (error) {
      console.error('Save search history error:', error);
    }
  },

  // Get search history
  async getSearchHistory(): Promise<string[]> {
    try {
      const history = await AsyncStorage.getItem('search_history');
      return history ? JSON.parse(history) : [];
    } catch (error) {
      console.error('Get search history error:', error);
      return [];
    }
  },

  // Clear search history
  async clearSearchHistory(): Promise<void> {
    try {
      await AsyncStorage.removeItem('search_history');
    } catch (error) {
      console.error('Clear search history error:', error);
    }
  },

  // Get popular searches
  getPopularSearches(): string[] {
    return [
      'خودروی تویوتا',
      'آپارتمان',
      'گوشی آیفون',
      'موتورسیکلت',
      'لپ تاپ'
    ];
  }
};