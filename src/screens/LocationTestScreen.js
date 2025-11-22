import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import LocationPicker from '../components/LocationPicker';
import AfghanistanService from '../data/afghanistanService';

const LocationTestScreen = () => {
  const [selectedProvince, setSelectedProvince] = useState(null);
  const [selectedDistricts, setSelectedDistricts] = useState([]);

  const handleLocationSelect = (province, districts) => {
    setSelectedProvince(province);
    setSelectedDistricts(districts);
    
    const districtNames = districts.map(d => d.name_fa).join('، ');
    Alert.alert(
      'موقعیت انتخاب شد',
      `ولایت: ${province.name_fa}\nولسوالیها: ${districtNames}`,
      [{ text: 'باشه', style: 'default' }]
    );
  };

  const zones = AfghanistanService.getZones();
  const totalProvinces = AfghanistanService.getAllProvinces().length;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>تست سیستم موقعیت افغانستان</Text>
        <Text style={styles.subtitle}>
          {totalProvinces} ولایت با تمام ولسوالیها
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>انتخاب موقعیت:</Text>
        <LocationPicker
          onLocationSelect={handleLocationSelect}
          selectedProvince={selectedProvince}
          selectedDistricts={selectedDistricts}
        />
      </View>

      {selectedProvince && selectedDistricts.length > 0 && (
        <View style={styles.selectedInfo}>
          <Text style={styles.selectedTitle}>موقعیت انتخاب شده:</Text>
          <View style={styles.infoRow}>
            <Text style={styles.label}>ولایت:</Text>
            <Text style={styles.value}>{selectedProvince.name_fa}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.label}>ولسوالیها:</Text>
            <Text style={styles.value}>{selectedDistricts.map(d => d.name_fa).join('، ')}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.label}>تعداد:</Text>
            <Text style={styles.value}>{selectedDistricts.length}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.label}>زون:</Text>
            <Text style={styles.value}>{selectedProvince.zone_fa}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.label}>ID ولایت:</Text>
            <Text style={styles.value}>{selectedProvince.id}</Text>
          </View>
        </View>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>زونهای موجود:</Text>
        {zones.map((zone, index) => (
          <View key={index} style={styles.zoneItem}>
            <Text style={styles.zoneName}>{zone.name_fa}</Text>
            <Text style={styles.zoneKey}>({zone.key})</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>نمونه ولایات:</Text>
        {AfghanistanService.getAllProvinces().slice(0, 5).map((province) => (
          <View key={province.id} style={styles.provinceItem}>
            <Text style={styles.provinceName}>{province.name_fa}</Text>
            <Text style={styles.provinceDetails}>
              {province.districts.length} ولسوالی - {province.zone_fa}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 20,
    backgroundColor: '#f8f9fa',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  selectedInfo: {
    margin: 20,
    padding: 15,
    backgroundColor: '#e8f5e8',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#c3e6c3',
  },
  selectedTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2d5a2d',
    marginBottom: 10,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  label: {
    fontSize: 14,
    color: '#555',
    fontWeight: '500',
  },
  value: {
    fontSize: 14,
    color: '#333',
  },
  zoneItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  zoneName: {
    fontSize: 14,
    color: '#333',
  },
  zoneKey: {
    fontSize: 12,
    color: '#666',
  },
  provinceItem: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  provinceName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  provinceDetails: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
});

export default LocationTestScreen;
