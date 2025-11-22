import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Dimensions,
  Alert,
  Image,
  ImageBackground,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { categories, cities } from '../shared/schema';
import { searchService, SearchFilters } from '../services/search';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const navigation = useNavigation();
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedCity, setSelectedCity] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchSuggestions, setSearchSuggestions] = useState<string[]>([]);
  const [language, setLanguage] = useState<'FA' | 'PS' | 'EN'>('FA');

  const allLocations: any[] = cities.flatMap(city => [
    { ...city, isProvince: true },
    ...(city.districts?.map(district => ({
      id: `${city.id}-${district.id}`,
      nameFA: district.nameFA,
      nameEN: district.nameEN,
      image: city.image,
      isDistrict: true,
      provinceId: city.id,
      districtId: district.id
    })) || [])
  ]);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'FA' ? 'PS' : prev === 'PS' ? 'EN' : 'FA');
  };

  const toggleCategory = (categoryId: string) => {
    setSelectedCategory(prev => prev === categoryId ? '' : categoryId);
    (navigation as any).navigate('Listings', { category: categoryId });
  };

  const toggleCity = (locationId: string) => {
    setSelectedCity(prev => prev === locationId ? '' : locationId);
    const location = allLocations.find(l => l.id === locationId);

    if (location?.isDistrict) {
      (navigation as any).navigate('Listings', {
        city: location.provinceId,
        districts: [location.districtId]
      });
    } else if (location?.isProvince) {
      (navigation as any).navigate('Listings', { city: locationId });
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      Alert.alert('خطا', 'لطفاً عبارت جستجو را وارد کنید');
      return;
    }

    setIsSearching(true);
    try {
      const filters: SearchFilters = { query: searchQuery.trim() };
      const results = await searchService.searchListings(filters);

      if (results.results.length > 0) {
        (navigation as any).navigate('Listings', { searchResults: results.results, searchQuery });
      } else {
        Alert.alert('نتیجهای یافت نشد', 'برای عبارت جستجوی شما نتیجهای پیدا نشد. لطفاً عبارت دیگری امتحان کنید.');
      }
    } catch (error) {
      Alert.alert('خطا', 'خطا در جستجو. لطفاً دوباره تلاش کنید.');
    } finally {
      setIsSearching(false);
    }
  };

  const handleSearchInput = async (text: string) => {
    setSearchQuery(text);
    if (text.length >= 2) {
      try {
        const suggestions = await searchService.getSearchSuggestions(text);
        setSearchSuggestions(suggestions);
      } catch (error) {
        console.error('Error getting suggestions:', error);
      }
    } else {
      setSearchSuggestions([]);
    }
  };

  const selectSuggestion = (suggestion: string) => {
    setSearchQuery(suggestion);
    setSearchSuggestions([]);
  };

  const renderCategory = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={[
        styles.categoryItem,
        selectedCategory === item.id && styles.selectedCategory
      ]}
      onPress={() => toggleCategory(item.id)}
    >
      <Text style={styles.categoryIcon}>{item.icon}</Text>
      <Text style={styles.categoryText}>{item.nameFA}</Text>
    </TouchableOpacity>
  );

  const renderCity = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={[
        styles.cityItem,
        selectedCity === item.id && styles.selectedCity
      ]}
      onPress={() => toggleCity(item.id)}
    >
      <ImageBackground
        source={{ uri: item.image || `http://localhost:3001/images/provinces/${item.nameEN}.png` }}
        style={styles.cityImageBackground}
        imageStyle={styles.cityImage}
      >
        <View style={styles.cityOverlay}>
          <Text style={styles.cityText}>
            {item.isDistrict ? `${item.nameFA} (${cities.find(c => c.id === item.provinceId)?.nameFA})` : item.nameFA}
          </Text>
          {item.isDistrict && (
            <Text style={styles.districtLabel}>ولسوالی</Text>
          )}
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity style={styles.homeButton}>
            <Text style={styles.homeIcon}>🏠</Text>
          </TouchableOpacity>
          <View style={styles.logoContainer}>
            <Text style={styles.title}>همرابازار</Text>
          </View>
          <TouchableOpacity
            style={styles.darichaButton}
            onPress={() => (navigation as any).navigate('DarichaStyle')}
          >
            <Text style={styles.darichaButtonText}>Daricha</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.langButton} onPress={toggleLanguage}>
            <Text style={styles.langText}>🌐 {language}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.loginButton}
            onPress={() => (navigation as any).navigate('Auth')}
          >
            <Text style={styles.loginText}>ورود</Text>
          </TouchableOpacity>
        </View>
      </View>
      
      <View style={styles.searchSection}>
        <Text style={styles.searchTitle}>جستجو</Text>
        <View style={styles.searchContainer}>
          <View style={styles.searchInputContainer}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="چی میگردی؟"
              placeholderTextColor="#999"
              textAlign="right"
              value={searchQuery}
              onChangeText={handleSearchInput}
            />
            {searchSuggestions.length > 0 && (
              <View style={styles.suggestionsContainer}>
                {searchSuggestions.map((suggestion, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.suggestionItem}
                    onPress={() => selectSuggestion(suggestion)}
                  >
                    <Text style={styles.suggestionText}>{suggestion}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
          <TouchableOpacity style={styles.categorySelect}>
            <Text style={styles.selectText}>انتخاب دستهبندی</Text>
            <Text style={styles.selectArrow}>▼</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.citySelect}>
            <Text style={styles.selectText}>انتخاب شهر</Text>
            <Text style={styles.selectArrow}>▼</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.searchButton, isSearching && styles.searchButtonDisabled]}
            onPress={handleSearch}
            disabled={isSearching}
          >
            {isSearching ? (
              <ActivityIndicator size="small" color="white" />
            ) : (
              <Text style={styles.searchButtonText}>🔍 جستجو</Text>
            )}
          </TouchableOpacity>
        </View>
        
        <TouchableOpacity
          style={styles.advancedFilterButton}
          onPress={() => (navigation as any).navigate('Filter')}
        >
          <Text style={styles.advancedFilterIcon}>⚙️</Text>
          <Text style={styles.advancedFilterText}>جستجوی پیشرفته</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>دستهبندیها</Text>
        <FlatList
          data={categories}
          renderItem={renderCategory}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.listContainer}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>شهرهای افغانستان</Text>
        <FlatList
          data={allLocations}
          renderItem={renderCity}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.listContainer}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>آگهیهای اخیر</Text>
        <View style={styles.recentListings}>
          {[
            { id: 1, title: 'خودروی تویوتا کمری ۲۰۱۸', price: '۲۵۰,۰۰۰ افغانی', image: '🚗', location: 'کابل' },
            { id: 2, title: 'آپارتمان ۳ خوابه', price: '۴۵۰,۰۰۰ افغانی', image: '🏠', location: 'هرات' },
            { id: 3, title: 'گوشی آیفون ۱۳', price: '۸۰,۰۰۰ افغانی', image: '📱', location: 'مزار شریف' },
            { id: 4, title: 'موتورسیکلت هوندا', price: '۱۲۰,۰۰۰ افغانی', image: '🏍️', location: 'قندهار' },
          ].map((listing) => (
            <TouchableOpacity key={listing.id} style={styles.listingCard}>
              <Text style={styles.listingImage}>{listing.image}</Text>
              <Text style={styles.listingTitle} numberOfLines={2}>{listing.title}</Text>
              <Text style={styles.listingPrice}>{listing.price}</Text>
              <Text style={styles.listingLocation}>📍 {listing.location}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <TouchableOpacity
        style={styles.createButton}
        onPress={() => (navigation as any).navigate('CreateListing')}
      >
        <Text style={styles.createButtonText}>+</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.testButton}
        onPress={() => (navigation as any).navigate('ProvinceImagesTest')}
      >
        <Text style={styles.testButtonText}>🖼️</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { backgroundColor: 'white', borderBottomWidth: 1, borderBottomColor: '#e5e7eb', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  headerTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 12, paddingTop: 45, paddingBottom: 12 },
  homeButton: { padding: 8 },
  homeIcon: { fontSize: 20 },
  logoContainer: { flex: 1, alignItems: 'center' },
  langButton: { backgroundColor: '#f3f4f6', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 6, borderWidth: 1, borderColor: '#e5e7eb' },
  langText: { fontSize: 12, fontWeight: '600', color: '#374151' },
  darichaButton: { position: 'absolute', left: 12, top: 46, backgroundColor: '#0a3d62', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 6 },
  darichaButtonText: { color: '#fff', fontWeight: '700' },
  loginButton: { backgroundColor: '#3b82f6', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6 },
  loginText: { color: 'white', fontWeight: 'bold', fontSize: 13 },
  searchSection: { backgroundColor: 'white', margin: 12, padding: 14, borderRadius: 12, borderWidth: 1, borderColor: '#e5e7eb', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  searchTitle: { fontSize: 17, fontWeight: 'bold', marginBottom: 12, textAlign: 'right' },
  searchContainer: { gap: 10 },
  searchInputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f9fafb', borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8, paddingHorizontal: 12 },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: { flex: 1, height: 38, fontSize: 14 },
  categorySelect: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#f9fafb', borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8, paddingHorizontal: 12, height: 38 },
  citySelect: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#f9fafb', borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8, paddingHorizontal: 12, height: 38 },
  selectText: { fontSize: 13, color: '#6b7280' },
  selectArrow: { fontSize: 12, color: '#6b7280' },
  searchButton: { backgroundColor: '#3b82f6', borderRadius: 8, paddingVertical: 10, alignItems: 'center' },
  searchButtonText: { color: 'white', fontWeight: 'bold', fontSize: 14 },
  title: { fontSize: 18, fontWeight: 'bold', color: '#3b82f6', textAlign: 'center' },
  subtitle: { fontSize: 16, color: '#e2e8f0', marginTop: 5, textAlign: 'center' },
  section: { marginVertical: 16 },
  sectionTitle: { fontSize: 17, fontWeight: 'bold', marginHorizontal: 16, marginBottom: 12, textAlign: 'right' },
  listContainer: { paddingHorizontal: 12 },
  categoryItem: { alignItems: 'center', marginHorizontal: 6, padding: 12, backgroundColor: 'white', borderRadius: 16, minWidth: 75, shadowColor: '#667eea', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 8, elevation: 6, borderWidth: 1, borderColor: 'rgba(102, 126, 234, 0.1)' },
  selectedCategory: { backgroundColor: '#667eea', transform: [{ scale: 1.05 }] },
  categoryIcon: { fontSize: 26, marginBottom: 6 },
  categoryText: { fontSize: 11, textAlign: 'center', color: '#374151' },
  cityItem: { marginHorizontal: 6, borderRadius: 16, minWidth: 100, height: 85, shadowColor: '#10b981', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 8, elevation: 6, overflow: 'hidden' },
  selectedCity: { transform: [{ scale: 1.05 }], borderWidth: 3, borderColor: '#10b981' },
  cityImageBackground: { width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' },
  cityImage: { borderRadius: 20 },
  cityOverlay: { backgroundColor: 'rgba(0,0,0,0.4)', width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center', borderRadius: 20 },
  cityIcon: { fontSize: 24, marginBottom: 4 },
  cityText: { fontSize: 11, textAlign: 'center', color: 'white', fontWeight: 'bold', textShadowColor: 'rgba(0,0,0,0.8)', textShadowOffset: { width: 1, height: 1 }, textShadowRadius: 2 },
  districtLabel: { fontSize: 9, color: 'white', marginTop: 2, fontWeight: '600' },
  cityFallback: { backgroundColor: '#10b981', width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center', borderRadius: 20 },
  placeholder: { backgroundColor: 'white', margin: 20, padding: 40, borderRadius: 10, alignItems: 'center' },
  placeholderText: { fontSize: 16, color: '#6b7280', textAlign: 'center' },
  createButton: { position: 'absolute', bottom: 20, right: 20, width: 60, height: 60, borderRadius: 30, backgroundColor: '#059669', justifyContent: 'center', alignItems: 'center', shadowColor: '#059669', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.4, shadowRadius: 12, elevation: 10 },
  createButtonText: { color: 'white', fontSize: 28, fontWeight: 'bold' },
  testButton: { position: 'absolute', bottom: 90, right: 20, width: 50, height: 50, borderRadius: 25, backgroundColor: '#8b5cf6', justifyContent: 'center', alignItems: 'center', shadowColor: '#8b5cf6', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.4, shadowRadius: 10, elevation: 8 },
  testButtonText: { fontSize: 22 },
  categoriesContainer: { paddingHorizontal: 16, gap: 16 },
  categoryItemNew: { alignItems: 'center', minWidth: 80 },
  categoryCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: 'white', borderWidth: 2, borderColor: '#e5e7eb', justifyContent: 'center', alignItems: 'center', marginBottom: 8, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  selectedCategoryNew: { transform: [{ scale: 1.05 }] },
  categoryIconNew: { fontSize: 32 },
  categoryTextNew: { fontSize: 12, textAlign: 'center', color: '#374151', fontWeight: '500', maxWidth: 80 },
  advancedFilterButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f3f4f6', borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8, paddingVertical: 12, marginTop: 8 },
  advancedFilterIcon: { fontSize: 16, marginRight: 8 },
  advancedFilterText: { fontSize: 14, color: '#374151', fontWeight: '500' },
  recentListings: { paddingHorizontal: 12, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 80 },
  listingCard: { backgroundColor: 'white', borderRadius: 12, padding: 10, marginBottom: 10, width: '48%', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  listingImage: { fontSize: 42, textAlign: 'center', marginBottom: 6 },
  listingInfo: { flex: 1 },
  listingTitle: { fontSize: 12, fontWeight: 'bold', marginBottom: 5, textAlign: 'right', lineHeight: 16, minHeight: 32 },
  listingPrice: { fontSize: 14, color: '#059669', fontWeight: 'bold', marginBottom: 3, textAlign: 'right' },
  listingLocation: { fontSize: 10, color: '#6b7280', textAlign: 'right' },
  suggestionsContainer: { position: 'absolute', top: 40, right: 0, left: 0, backgroundColor: 'white', borderRadius: 8, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3, zIndex: 1000 },
  suggestionItem: { padding: 12, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  suggestionText: { fontSize: 14, textAlign: 'right', color: '#374151' },
  searchButtonDisabled: { opacity: 0.6 },
});
