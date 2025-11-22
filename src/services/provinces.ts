import api from './api';

export interface ProvinceImage {
  name: string;
  imageUrl: string;
  staticUrl: string;
}

export interface ProvincesResponse {
  success: boolean;
  provinces: ProvinceImage[];
  total: number;
}

class ProvincesService {
  async getProvinceImages(): Promise<ProvincesResponse> {
    try {
      const response = await api.get('/provinces/images');
      return response.data;
    } catch (error) {
      console.error('خطا در دریافت عکسهای ولایات:', error);
      throw error;
    }
  }

  async getProvinceImage(provinceName: string): Promise<string> {
    try {
      const baseUrl = 'http://31.97.73.248:8443';
      return `${baseUrl}/png/${provinceName}.png`;
    } catch (error) {
      console.error('خطا در دریافت عکس ولایت:', error);
      throw error;
    }
  }

  // نقشه نام ولایات انگلیسی به فارسی
  getProvinceNameInFarsi(englishName: string): string {
    const provinceNames: { [key: string]: string } = {
      'badakshan': 'بدخشان',
      'badghis': 'بادغیس',
      'baghlan': 'بغلان',
      'balkh': 'بلخ',
      'bamyan': 'بامیان',
      'daykundi': 'دایکندی',
      'farah': 'فراه',
      'faryab': 'فاریاب',
      'ghazni': 'غزنی',
      'ghor': 'غور',
      'helmand': 'هلمند',
      'herat': 'هرات',
      'jawzjan': 'جوزجان',
      'kabul': 'کابل',
      'kandhar': 'قندهار',
      'kapisa': 'کاپیسا',
      'khost': 'خوست',
      'kunar': 'کنر',
      'kunduz': 'کندز',
      'laghman': 'لغمان',
      'logar': 'لوگر',
      'nangarhar': 'ننگرهار',
      'nimroz': 'نیمروز',
      'nuristan': 'نورستان',
      'paktia': 'پکتیا',
      'paktika': 'پکتیکا',
      'panjsher': 'پنجشیر',
      'parwan': 'پروان',
      'samangan': 'سمنگان',
      'sari-pul': 'سرپل',
      'takhar': 'تخار',
      'uruzgan': 'ارزگان',
      'wardak': 'وردک',
      'zabul': 'زابل'
    };

    return provinceNames[englishName] || englishName;
  }
}

export const provincesService = new ProvincesService();