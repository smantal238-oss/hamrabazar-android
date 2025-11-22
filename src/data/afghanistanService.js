import provincesData from './afghanistan-provinces.json';
import translationsData from './afghanistan-translations-fa.json';

class AfghanistanService {
  constructor() {
    this.provinces = provincesData;
    this.translations = this.createTranslationMap(translationsData);
  }

  createTranslationMap(translations) {
    const map = {};
    translations.forEach(item => {
      const key = Object.keys(item)[0];
      const value = Object.values(item)[0];
      map[key] = value;
    });
    return map;
  }

  getAllProvinces() {
    return this.provinces.map(province => ({
      ...province,
      name_fa: this.translations[province.id.toString()],
      zone_fa: this.translations[province.zone]
    }));
  }

  getProvinceById(id) {
    const province = this.provinces.find(p => p.id === id);
    if (!province) return null;
    
    return {
      ...province,
      name_fa: this.translations[province.id.toString()],
      zone_fa: this.translations[province.zone],
      districts: province.districts.map(district => ({
        ...district,
        name_fa: this.translations[district.id.toString()]
      }))
    };
  }

  getDistrictsByProvinceId(provinceId) {
    const province = this.getProvinceById(provinceId);
    return province ? province.districts : [];
  }

  getDistrictById(provinceId, districtId) {
    const province = this.getProvinceById(provinceId);
    if (!province) return null;
    
    const district = province.districts.find(d => d.id === districtId);
    return district || null;
  }

  searchProvinces(query) {
    if (!query) return this.getAllProvinces();
    
    const lowerQuery = query.toLowerCase();
    return this.getAllProvinces().filter(province => 
      province.name_fa.includes(query) || 
      province.title.toLowerCase().includes(lowerQuery)
    );
  }

  searchDistricts(query) {
    if (!query) return [];
    
    const results = [];
    const lowerQuery = query.toLowerCase();
    
    this.getAllProvinces().forEach(province => {
      const matchingDistricts = province.districts.filter(district =>
        district.name_fa.includes(query) || 
        district.title.toLowerCase().includes(lowerQuery)
      );
      
      if (matchingDistricts.length > 0) {
        results.push({
          province: {
            id: province.id,
            title: province.title,
            name_fa: province.name_fa
          },
          districts: matchingDistricts
        });
      }
    });
    
    return results;
  }

  getProvincesByZone(zone) {
    return this.getAllProvinces().filter(province => province.zone === zone);
  }

  getZones() {
    const zones = [...new Set(this.provinces.map(p => p.zone))];
    return zones.map(zone => ({
      key: zone,
      name_fa: this.translations[zone]
    }));
  }
}

export default new AfghanistanService();