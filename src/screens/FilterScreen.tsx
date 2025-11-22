import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Modal,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { categories, cities } from '../shared/schema';

export default function FilterScreen() {
  const navigation = useNavigation();
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSubcategory, setSelectedSubcategory] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showCityModal, setShowCityModal] = useState(false);

  const selectedCategoryData = categories.find(c => c.id === selectedCategory);
  const selectedCityData = cities.find(c => c.id === selectedCity);

  const applyFilters = () => {
    (navigation as any).navigate('Listings', {
      category: selectedCategory,
      subcategory: selectedSubcategory,
      city: selectedCity,
      district: selectedDistrict
    });
  };

  const clearFilters = () => {
    setSelectedCategory('');
    setSelectedSubcategory('');
    setSelectedCity('');
    setSelectedDistrict('');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => (navigation as any).goBack()}
        >
          <Text style={styles.backButtonText}>← بازگشت</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>فیلتر آگهیها</Text>
      </View>

      <ScrollView style={styles.content}>
        {/* Category Filter */}
        <View style={styles.filterSection}>
          <Text style={styles.filterTitle}>دستهبندی</Text>
          <TouchableOpacity 
            style={styles.filterButton}
            onPress={() => setShowCategoryModal(true)}
          >
            <Text style={styles.filterButtonText}>
              {selectedCategoryData ? selectedCategoryData.nameFA : 'انتخاب دستهبندی'}
            </Text>
            <Text style={styles.arrow}>▼</Text>
          </TouchableOpacity>

          {/* Subcategory */}
          {selectedCategoryData?.subcategories && (
            <View style={styles.subFilterSection}>
              <Text style={styles.subFilterTitle}>زیردستهبندی</Text>
              {selectedCategoryData.subcategories.map((sub) => (
                <TouchableOpacity
                  key={sub.id}
                  style={[
                    styles.subFilterItem,
                    selectedSubcategory === sub.id && styles.selectedSubFilter
                  ]}
                  onPress={() => setSelectedSubcategory(
                    selectedSubcategory === sub.id ? '' : sub.id
                  )}
                >
                  <Text style={styles.subFilterText}>{sub.nameFA}</Text>
                  {selectedSubcategory === sub.id && <Text style={styles.checkmark}>✓</Text>}
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* City Filter */}
        <View style={styles.filterSection}>
          <Text style={styles.filterTitle}>شهر</Text>
          <TouchableOpacity 
            style={styles.filterButton}
            onPress={() => setShowCityModal(true)}
          >
            <Text style={styles.filterButtonText}>
              {selectedCityData ? selectedCityData.nameFA : 'انتخاب شهر'}
            </Text>
            <Text style={styles.arrow}>▼</Text>
          </TouchableOpacity>

          {/* Districts */}
          {selectedCityData?.districts && (
            <View style={styles.subFilterSection}>
              <Text style={styles.subFilterTitle}>ولسوالی</Text>
              {selectedCityData.districts.map((district) => (
                <TouchableOpacity
                  key={district.id}
                  style={[
                    styles.subFilterItem,
                    selectedDistrict === district.id && styles.selectedSubFilter
                  ]}
                  onPress={() => setSelectedDistrict(
                    selectedDistrict === district.id ? '' : district.id
                  )}
                >
                  <Text style={styles.subFilterText}>{district.nameFA}</Text>
                  {selectedDistrict === district.id && <Text style={styles.checkmark}>✓</Text>}
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.clearButton} onPress={clearFilters}>
            <Text style={styles.clearButtonText}>پاک کردن فیلترها</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.applyButton} onPress={applyFilters}>
            <Text style={styles.applyButtonText}>اعمال فیلتر</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Category Modal */}
      <Modal visible={showCategoryModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>انتخاب دستهبندی</Text>
            <ScrollView style={styles.modalList}>
              {categories.map((category) => (
                <TouchableOpacity
                  key={category.id}
                  style={styles.modalItem}
                  onPress={() => {
                    setSelectedCategory(category.id);
                    setSelectedSubcategory('');
                    setShowCategoryModal(false);
                  }}
                >
                  <Text style={styles.modalItemIcon}>{category.icon}</Text>
                  <Text style={styles.modalItemText}>{category.nameFA}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            <TouchableOpacity 
              style={styles.modalCloseButton}
              onPress={() => setShowCategoryModal(false)}
            >
              <Text style={styles.modalCloseText}>بستن</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* City Modal */}
      <Modal visible={showCityModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>انتخاب شهر</Text>
            <ScrollView style={styles.modalList}>
              {cities.map((city) => (
                <TouchableOpacity
                  key={city.id}
                  style={styles.modalItem}
                  onPress={() => {
                    setSelectedCity(city.id);
                    setSelectedDistrict('');
                    setShowCityModal(false);
                  }}
                >
                  <Text style={styles.modalItemIcon}>{city.icon}</Text>
                  <Text style={styles.modalItemText}>{city.nameFA}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            <TouchableOpacity 
              style={styles.modalCloseButton}
              onPress={() => setShowCityModal(false)}
            >
              <Text style={styles.modalCloseText}>بستن</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: 'white',
    paddingTop: 50,
    paddingBottom: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  backButton: {
    marginRight: 16,
  },
  backButtonText: {
    fontSize: 16,
    color: '#3b82f6',
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    flex: 1,
    textAlign: 'center',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  filterSection: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  filterTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'right',
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 48,
  },
  filterButtonText: {
    fontSize: 16,
    color: '#374151',
  },
  arrow: {
    fontSize: 12,
    color: '#6b7280',
  },
  subFilterSection: {
    marginTop: 16,
  },
  subFilterTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'right',
  },
  subFilterItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#f9fafb',
    borderRadius: 8,
    marginBottom: 8,
  },
  selectedSubFilter: {
    backgroundColor: '#dbeafe',
    borderColor: '#3b82f6',
    borderWidth: 1,
  },
  subFilterText: {
    fontSize: 14,
    color: '#374151',
  },
  checkmark: {
    fontSize: 16,
    color: '#3b82f6',
    fontWeight: 'bold',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
  },
  clearButton: {
    flex: 1,
    backgroundColor: '#6b7280',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  clearButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  applyButton: {
    flex: 1,
    backgroundColor: '#3b82f6',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  applyButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '70%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  modalList: {
    maxHeight: 400,
  },
  modalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  modalItemIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  modalItemText: {
    fontSize: 16,
    color: '#374151',
  },
  modalCloseButton: {
    backgroundColor: '#3b82f6',
    margin: 20,
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  modalCloseText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});