import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Dimensions,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ProvinceImageLoader } from '../components/ProvinceImageLoader';
import { useProvinceImages } from '../hooks/useProvinceImages';
import { provincesService } from '../services/provinces';

const { width } = Dimensions.get('window');
const itemWidth = (width - 60) / 2;

const provinces = [
  'badakshan', 'badghis', 'baghlan', 'balkh', 'bamyan', 'daykundi',
  'farah', 'faryab', 'ghazni', 'ghor', 'helmand', 'herat',
  'jawzjan', 'kabul', 'kandhar', 'kapisa', 'khost', 'kunar',
  'kunduz', 'laghman', 'logar', 'nangarhar', 'nimroz', 'nuristan',
  'paktia', 'paktika', 'panjsher', 'parwan', 'samangan', 'sari-pul',
  'takhar', 'uruzgan', 'wardak', 'zabul'
];

export default function ProvinceImagesTestScreen() {
  const navigation = useNavigation();
  const { loading, error, refreshImages } = useProvinceImages();

  const renderProvince = ({ item }: { item: string }) => (
    <TouchableOpacity
      style={styles.provinceItem}
      onPress={() => {
        Alert.alert(
          'عکس ولایت',
          `${provincesService.getProvinceNameInFarsi(item)} - ${item}`,
          [{ text: 'باشه', style: 'default' }]
        );
      }}
    >
      <ProvinceImageLoader
        provinceName={item}
        style={styles.provinceImage}
        showName={true}
        fallbackIcon="🏛️"
      />
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>← بازگشت</Text>
        </TouchableOpacity>
        <Text style={styles.title}>عکسهای ولایات افغانستان</Text>
        <TouchableOpacity
          style={styles.refreshButton}
          onPress={refreshImages}
        >
          <Text style={styles.refreshButtonText}>🔄</Text>
        </TouchableOpacity>
      </View>

      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={refreshImages}>
            <Text style={styles.retryButtonText}>تلاش مجدد</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.infoContainer}>
        <Text style={styles.infoText}>
          تعداد کل ولایات: {provinces.length}
        </Text>
        <Text style={styles.infoText}>
          وضعیت: {loading ? 'در حال بارگذاری...' : 'آماده'}
        </Text>
      </View>

      <FlatList
        data={provinces}
        renderItem={renderProvince}
        keyExtractor={(item) => item}
        numColumns={2}
        contentContainerStyle={styles.listContainer}
        columnWrapperStyle={styles.row}
        scrollEnabled={false}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 16,
    color: '#3b82f6',
    fontWeight: 'bold',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    textAlign: 'center',
    flex: 1,
  },
  refreshButton: {
    padding: 8,
  },
  refreshButtonText: {
    fontSize: 20,
  },
  errorContainer: {
    backgroundColor: '#fef2f2',
    borderColor: '#fecaca',
    borderWidth: 1,
    borderRadius: 8,
    padding: 16,
    margin: 20,
    alignItems: 'center',
  },
  errorText: {
    color: '#dc2626',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 12,
  },
  retryButton: {
    backgroundColor: '#dc2626',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  retryButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  infoContainer: {
    backgroundColor: 'white',
    margin: 20,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  infoText: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'right',
    marginBottom: 4,
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  row: {
    justifyContent: 'space-between',
  },
  provinceItem: {
    width: itemWidth,
    height: 120,
    marginBottom: 16,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  provinceImage: {
    width: '100%',
    height: '100%',
  },
});