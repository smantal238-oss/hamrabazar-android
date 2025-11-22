import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, FlatList, TextInput, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AfghanistanService from '../data/afghanistanService';

const LocationPicker = ({ onLocationSelect, selectedProvince, selectedDistricts = [] }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [step, setStep] = useState('province');
  const [provinces, setProvinces] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [tempProvince, setTempProvince] = useState(null);
  const [selectedDistrictIds, setSelectedDistrictIds] = useState([]);

  useEffect(() => {
    loadProvinces();
  }, []);

  const loadProvinces = () => {
    try {
      const allProvinces = AfghanistanService.getAllProvinces();
      setProvinces(allProvinces || []);
    } catch (error) {
      console.error('Error loading provinces:', error);
      setProvinces([]);
    }
  };

  const loadDistricts = (provinceId) => {
    const provinceDistricts = AfghanistanService.getDistrictsByProvinceId(provinceId);
    setDistricts(provinceDistricts);
    setSelectedDistrictIds([]);
  };

  const handleProvinceSelect = (province) => {
    if (!province || !province.id) {
      Alert.alert('خطا', 'اطلاعات ولایت نامعتبر است');
      return;
    }
    setTempProvince(province);
    loadDistricts(province.id);
    setStep('district');
    setSearchQuery('');
  };

  const toggleDistrictSelect = (districtId) => {
    setSelectedDistrictIds(prev =>
      prev.includes(districtId)
        ? prev.filter(id => id !== districtId)
        : [...prev, districtId]
    );
  };

  const toggleAllDistricts = () => {
    if (selectedDistrictIds.length === districts.length) {
      setSelectedDistrictIds([]);
    } else {
      setSelectedDistrictIds(districts.map(d => d.id));
    }
  };

  const handleApply = () => {
    if (selectedDistrictIds.length === 0) {
      Alert.alert('خطا', 'حداقل یک ولسوالی را انتخاب کنید');
      return;
    }
    const selectedDists = districts.filter(d => selectedDistrictIds.includes(d.id));
    onLocationSelect(tempProvince, selectedDists);
    setModalVisible(false);
    setStep('province');
    setSearchQuery('');
  };

  const filteredProvinces = searchQuery 
    ? AfghanistanService.searchProvinces(searchQuery)
    : provinces;

  const filteredDistricts = searchQuery
    ? districts.filter(d => 
        d.name_fa.includes(searchQuery) || 
        d.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : districts;

  const renderProvinceItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.listItem}
      onPress={() => handleProvinceSelect(item)}
    >
      <Text style={styles.itemText}>{item.name_fa || item.title || 'نامشخص'}</Text>
    </TouchableOpacity>
  );

  const renderDistrictItem = ({ item }) => {
    const isSelected = selectedDistrictIds.includes(item.id);
    return (
      <TouchableOpacity 
        style={styles.listItem}
        onPress={() => toggleDistrictSelect(item.id)}
      >
        <View style={styles.districtRow}>
          <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
            {isSelected && <Text style={styles.checkmark}>✓</Text>}
          </View>
          <Text style={styles.itemText}>{item.name_fa || item.title || 'نامشخص'}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  const isAllSelected = selectedDistrictIds.length === districts.length;

  return (
    <View>
      <TouchableOpacity 
        style={styles.button}
        onPress={() => setModalVisible(true)}
      >
        <Ionicons name="location-outline" size={20} color="white" />
        <Text style={styles.buttonText}>انتخاب ولسوالی</Text>
      </TouchableOpacity>

      {selectedProvince && selectedDistricts.length > 0 && (
        <Text style={styles.selectedText}>
          ✓ {selectedProvince.name_fa} - {selectedDistricts.length} ولسوالی
        </Text>
      )}

      <Modal
        visible={modalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity 
              onPress={() => {
                if (step === 'district') {
                  setStep('province');
                  setSearchQuery('');
                } else {
                  setModalVisible(false);
                }
              }}
            >
              <Ionicons name="arrow-back" size={24} color="#007AFF" />
            </TouchableOpacity>
            
            <Text style={styles.modalTitle}>
              {step === 'province' ? 'انتخاب ولایت' : 'انتخاب ولسوالی'}
            </Text>
            
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text style={styles.cancelButton}>لغو</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.searchContainer}>
            <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder={step === 'province' ? 'جستجوی ولایت...' : 'جستجوی ولسوالی...'}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          {step === 'district' && (
            <TouchableOpacity 
              style={styles.selectAllItem}
              onPress={toggleAllDistricts}
            >
              <View style={[styles.checkbox, isAllSelected && styles.checkboxSelected]}>
                {isAllSelected && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={styles.selectAllText}>همه {tempProvince?.name_fa}</Text>
            </TouchableOpacity>
          )}

          <FlatList
            data={step === 'province' ? filteredProvinces : filteredDistricts}
            renderItem={step === 'province' ? renderProvinceItem : renderDistrictItem}
            keyExtractor={(item) => item.id.toString()}
            style={styles.list}
          />

          {step === 'district' && (
            <View style={styles.footer}>
              <TouchableOpacity 
                style={[styles.applyButton, selectedDistrictIds.length === 0 && styles.applyButtonDisabled]}
                onPress={handleApply}
                disabled={selectedDistrictIds.length === 0}
              >
                <Text style={styles.applyButtonText}>اعمال ({selectedDistrictIds.length})</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 12,
    gap: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  selectedText: {
    marginTop: 10,
    fontSize: 14,
    color: '#059669',
    textAlign: 'center',
    fontWeight: '500',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
    paddingTop: 50,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  cancelButton: {
    color: '#007AFF',
    fontSize: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 16,
    padding: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  list: {
    flex: 1,
    paddingBottom: 80,
  },
  listItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  selectAllItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 2,
    borderBottomColor: '#e9ecef',
    backgroundColor: '#f8f9fa',
  },
  districtRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#d1d5db',
    marginLeft: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxSelected: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  checkmark: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  itemText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginLeft: 12,
  },
  selectAllText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginLeft: 12,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'white',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
  },
  applyButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  applyButtonDisabled: {
    backgroundColor: '#d1d5db',
  },
  applyButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default LocationPicker;
