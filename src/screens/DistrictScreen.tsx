import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { cities } from '../shared/schema';

export default function DistrictScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { cityId } = (route.params as any) || {};

  const city = cities.find(c => c.id === cityId);

  if (!city || !city.districts) {
    return (
      <View style={styles.container}>
        <Text>ولایت یافت نشد</Text>
      </View>
    );
  }

  const handleDistrictPress = (districtId: string) => {
    (navigation as any).navigate('Listings', {
      city: cityId,
      districts: [districtId]
    });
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
        <Text style={styles.headerTitle}>{city.nameFA}</Text>
      </View>

      <ScrollView style={styles.content}>
        <Text style={styles.sectionTitle}>انتخاب ولسوالی</Text>

        {city.districts.map((district) => (
          <TouchableOpacity
            key={district.id}
            style={styles.districtItem}
            onPress={() => handleDistrictPress(district.id)}
          >
            <Text style={styles.districtText}>{district.nameFA}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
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
    paddingBottom: 100,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'right',
    color: '#1f2937',
  },
  districtItem: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  districtText: {
    fontSize: 16,
    color: '#1f2937',
    textAlign: 'right',
  },
});
