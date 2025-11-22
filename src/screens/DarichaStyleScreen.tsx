import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
  Dimensions,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Modal } from 'react-native';

// load provinces data (list of provinces with districts)
const provinces: any[] = require('../data/afghanistan-provinces.json');

const windowWidth = Dimensions.get('window').width;

type CityItem = {
  id: string;
  name: string;
  image: string;
  category: string;
};

const sampleCities: CityItem[] = [
  { id: '1', name: 'کابل', image: 'https://images.unsplash.com/photo-1526481280698-9c2f15b6c9c6?w=800', category: 'گردشگری' },
  { id: '2', name: 'هرات', image: 'https://images.unsplash.com/photo-1505765053313-3b5b7b1d0c3c?w=800', category: 'تاریخی' },
  { id: '3', name: 'بلخ', image: 'https://images.unsplash.com/photo-1495020689067-958852a7765e?w=800', category: 'صنعتی' },
  { id: '4', name: 'کندهار', image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800', category: 'اقامتی' },
  { id: '5', name: 'بامیان', image: 'https://images.unsplash.com/photo-1505238680356-667803448bb6?w=800', category: 'طبیعت' },
  { id: '6', name: 'ننگرهار', image: 'https://images.unsplash.com/photo-1520975926550-7d6b5d0b6c90?w=800', category: 'گردشگری' },
];

const categories = ['همه', 'گردشگری', 'تاریخی', 'صنعتی', 'اقامتی', 'طبیعت'];

export default function DarichaStyleScreen() {
  const navigation = useNavigation();
  const [selectedCategory, setSelectedCategory] = useState<string>('همه');
  const [debugTimestamp] = useState<string>(new Date().toLocaleString());
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);

  // map Persian display names to english keys used in provinces JSON
  const persianToEng: Record<string, string> = {
    کابل: 'kabul',
    هرات: 'herat',
    بلخ: 'balkh',
    کندهار: 'kandahar',
    بامیان: 'bamyan',
    ننگرهار: 'nangarhar',
  };

  const getProvinceByPersianName = (persianName: string) => {
    const eng = persianToEng[persianName];
    if (!eng) return null;
    return provinces.find((p) => p.title && p.title.toLowerCase() === eng.toLowerCase()) || null;
  };

  const filtered = sampleCities.filter((c) => selectedCategory === 'همه' || c.category === selectedCategory);

  const renderCity = ({ item }: { item: CityItem }) => (
    <TouchableOpacity
      style={styles.cityCard}
      onPress={() => {
        // select city and show its districts
        setSelectedCity(item.name);
        setSelectedDistrict(null);
      }}
    >
      <Image source={{ uri: item.image }} style={styles.cityImage} />
      {/* zoom icon (tap to open large image) */}
      <TouchableOpacity
        style={styles.zoomIcon}
        onPress={() => {
          setZoomImageUri(item.image);
          setZoomVisible(true);
        }}
      >
        <Text style={styles.zoomIconText}>🔍</Text>
      </TouchableOpacity>
      <View style={styles.cityOverlay}>
        <Text style={styles.cityTitle}>{item.name}</Text>
      </View>
    </TouchableOpacity>
  );

  const [zoomVisible, setZoomVisible] = useState(false);
  const [zoomImageUri, setZoomImageUri] = useState<string | null>(null);

  return (
    <View style={styles.container}>
      {/* visible debug banner so you can confirm changes */}
      <View style={styles.debugBanner}>
        <Text style={styles.debugBannerText}>تست: تغییرات اعمال شد — {debugTimestamp}</Text>
      </View>
      {/* zoom modal */}
      <Modal visible={zoomVisible} animationType="fade" onRequestClose={() => setZoomVisible(false)}>
        <View style={styles.zoomContainer}>
          <TouchableOpacity style={styles.zoomClose} onPress={() => setZoomVisible(false)}>
            <Text style={styles.zoomCloseText}>✕</Text>
          </TouchableOpacity>
          {zoomImageUri ? (
            <Image source={{ uri: zoomImageUri }} style={styles.zoomImage} resizeMode="contain" />
          ) : null}
        </View>
      </Modal>
      <View style={styles.header}>
        <View style={styles.headerRight}>
          <Text style={styles.logoText}>دارچه‌سا</Text>
        </View>
        <View style={styles.headerLeftButtons}>
          <TouchableOpacity style={styles.topIcon} onPress={() => (navigation as any).goBack()}>
            <Text style={styles.topIconText}>⟵</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.topIcon} onPress={() => { /* search action */ }}>
            <Text style={styles.topIconText}>🔍</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* category chips in a two-column-like layout (wrapped) */}
      <ScrollView horizontal={false} contentContainerStyle={styles.chipsContainer}>
        <View style={styles.chipsRow}>
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[styles.chip, selectedCategory === cat && styles.chipSelected]}
              onPress={() => setSelectedCategory(cat)}
            >
              <Text style={[styles.chipText, selectedCategory === cat && styles.chipTextSelected]}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* districts chips: shown when a city is selected */}
      {selectedCity && (
        <View style={styles.districtsArea}>
          <Text style={styles.sectionTitle}>{selectedCity} - ولسوالی‌ها</Text>
          <View style={styles.districtsWrap}>
            <TouchableOpacity
              style={[styles.districtChip, selectedDistrict === null && styles.districtChipSelected]}
              onPress={() => {
                // select "all districts" but do NOT navigate automatically
                setSelectedDistrict(null);
              }}
            >
              <Text style={[styles.districtText, selectedDistrict === null && styles.districtTextSelected]}>همه</Text>
            </TouchableOpacity>

            {(() => {
              const prov = getProvinceByPersianName(selectedCity);
              if (!prov || !prov.districts) return null;
              return prov.districts.map((d: any) => (
                <TouchableOpacity
                  key={d.id}
                  style={[
                    styles.districtChip,
                    selectedDistrict === d.title && styles.districtChipSelected,
                  ]}
                  onPress={() => {
                    // set selected district but do NOT navigate automatically
                    setSelectedDistrict(d.title);
                  }}
                >
                  <Text style={[styles.districtText, selectedDistrict === d.title && styles.districtTextSelected]}>{d.title}</Text>
                </TouchableOpacity>
              ));
            })()}
          </View>
          {/* action row: apply filter or go back */}
          <View style={styles.districtActions}>
            <TouchableOpacity
              style={styles.applyButton}
              onPress={() => {
                // navigate to Listings with selected city and district (district may be null meaning all)
                (navigation as any).navigate('Listings', { city: selectedCity, district: selectedDistrict });
              }}
            >
              <Text style={styles.applyButtonText}>نمایش آگهی‌ها</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.backButtonSmall}
              onPress={() => {
                // clear selection and go back to city grid
                setSelectedCity(null);
                setSelectedDistrict(null);
              }}
            >
              <Text style={styles.backButtonText}>بازگشت</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* big grid at bottom: 2 columns (show cities when no city selected) */}
      <View style={styles.gridContainer}>
        <FlatList
          data={selectedCity ? [] : filtered}
          renderItem={renderCity}
          keyExtractor={(item) => item.id}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.gridList}
        />
      </View>

      {/* alternate floating vertical buttons on the left side (different placement) */}
      <View style={styles.floatingLeftColumn} pointerEvents="box-none">
        <TouchableOpacity style={styles.floatButton} onPress={() => {/* filter */}}>
          <Text style={styles.floatText}>⚙️</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.floatButton, { marginTop: 12 }]} onPress={() => {/* favorite */}}>
          <Text style={styles.floatText}>⭐</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.floatButton, { marginTop: 12 }]} onPress={() => {/* map */}}>
          <Text style={styles.floatText}>🗺️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff' },
  header: {
    height: 90,
    paddingTop: 40,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerRight: {
    flex: 1,
    alignItems: 'flex-end',
  },
  logoText: { fontSize: 20, fontWeight: '700', color: '#0a3d62' },
  headerLeftButtons: { flexDirection: 'row', alignItems: 'center' },
  topIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  topIconText: { fontSize: 16 },

  chipsContainer: { paddingHorizontal: 12, paddingTop: 12 },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
    gap: 8,
  },
  chip: {
    backgroundColor: '#f3f4f6',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginLeft: 8,
    marginBottom: 8,
  },
  chipSelected: { backgroundColor: '#0a3d62' },
  chipText: { fontSize: 14, color: '#333' },
  chipTextSelected: { color: '#fff' },

  gridContainer: { flex: 1, paddingHorizontal: 8, paddingTop: 8 },
  gridList: { paddingBottom: 80 },
  cityCard: {
    flex: 1,
    margin: 8,
    height: windowWidth * 0.5,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: '#000',
  },
  cityImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  cityOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  cityTitle: { color: '#fff', fontSize: 18, fontWeight: '700', textAlign: 'right' },

  districtsArea: { paddingHorizontal: 12, paddingTop: 12, paddingBottom: 6 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#0a3d62', textAlign: 'right', marginBottom: 8 },
  districtsWrap: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-end', gap: 8 },
  districtChip: {
    backgroundColor: '#f3f4f6',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 18,
    marginLeft: 8,
    marginBottom: 8,
  },
  districtChipSelected: { backgroundColor: '#0a3d62' },
  districtText: { fontSize: 13, color: '#333' },
  districtTextSelected: { color: '#fff' },

  districtActions: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 12, marginTop: 8 },
  applyButton: { flex: 1, backgroundColor: '#0a3d62', paddingVertical: 12, borderRadius: 10, alignItems: 'center', marginRight: 8 },
  applyButtonText: { color: '#fff', fontWeight: '700' },
  backButtonSmall: { paddingVertical: 12, paddingHorizontal: 14, borderRadius: 10, borderWidth: 1, borderColor: '#ddd', alignItems: 'center', justifyContent: 'center' },
  backButtonText: { color: '#333', fontWeight: '700' },

  floatingLeftColumn: {
    position: 'absolute',
    left: 12,
    bottom: 30,
    alignItems: 'center',
  },
  floatButton: {
    width: 52,
    height: 52,
    borderRadius: 12,
    backgroundColor: '#0a3d62',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
  },
  floatText: { color: '#fff', fontSize: 20 },
  zoomIcon: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(255,255,255,0.85)',
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  zoomIconText: { fontSize: 16 },
  zoomContainer: { flex: 1, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' },
  zoomImage: { width: '100%', height: '100%' },
  zoomClose: { position: 'absolute', top: 40, right: 20, zIndex: 20, backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: 20, padding: 6 },
  zoomCloseText: { fontSize: 16, fontWeight: '700' },
  debugBanner: { width: '100%', backgroundColor: '#c62828', paddingVertical: 8, paddingHorizontal: 12, alignItems: 'flex-end' },
  debugBannerText: { color: '#fff', fontWeight: '700' },
});
