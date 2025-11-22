import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';

const sampleListings = [
  { id: '1', title: 'تویوتا کرولا 2020', price: 15000, city: 'کابل', image: 'https://images.unsplash.com/photo-1549924231-f129b911e442?w=300&h=200&fit=crop', category: 'vehicles' },
  { id: '2', title: 'هوندا سیویک 2019', price: 12000, city: 'هرات', image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=300&h=200&fit=crop', category: 'vehicles' },
  { id: '3', title: 'آیفون 14 پرو', price: 1200, city: 'کابل', image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300&h=200&fit=crop', category: 'electronics' },
  { id: '4', title: 'لپ تاپ دل HP', price: 800, city: 'بلخ', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=200&fit=crop', category: 'electronics' },
  { id: '5', title: 'انگشتر طلا 18 عیار', price: 500, city: 'هرات', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=300&h=200&fit=crop', category: 'jewelry' },
  { id: '6', title: 'گردنبند نقره', price: 300, city: 'کابل', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=300&h=200&fit=crop', category: 'jewelry' },
  { id: '7', title: 'خانه 3 خوابه', price: 85000, city: 'کابل', image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=300&h=200&fit=crop', category: 'realestate' },
  { id: '8', title: 'آپارتمان مدرن', price: 65000, city: 'هرات', image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=300&h=200&fit=crop', category: 'realestate' },
  { id: '9', title: 'کت مردانه چرم', price: 150, city: 'بلخ', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&h=200&fit=crop', category: 'mens-clothes' },
  { id: '10', title: 'کفش رسمی مردانه', price: 80, city: 'کابل', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300&h=200&fit=crop', category: 'mens-clothes' }
];

export default function ListingsScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { category, city } = (route.params as any) || {};
  
  const [searchText, setSearchText] = useState('');

  const filteredListings = sampleListings.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchText.toLowerCase());
    const matchesCategory = !category || item.category === category;
    const matchesCity = !city || item.city === city;
    return matchesSearch && matchesCategory && matchesCity;
  });

  const renderListing = ({ item }) => (
    <TouchableOpacity 
      style={styles.listingCard}
      onPress={() => (navigation as any).navigate('ListingDetail', { listing: item })}
    >
      <Image source={{ uri: item.image }} style={styles.listingImage} />
      <View style={styles.listingInfo}>
        <Text style={styles.listingTitle}>{item.title}</Text>
        <Text style={styles.listingPrice}>${item.price.toLocaleString()}</Text>
        <Text style={styles.listingCity}>📍 {item.city}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.header}
      >
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => (navigation as any).goBack()}
        >
          <Text style={styles.backButtonText}>← بازگشت</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>آگهیها</Text>
      </LinearGradient>

      <View style={styles.filterContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="جستجو در آگهیها..."
          value={searchText}
          onChangeText={setSearchText}
          textAlign="right"
        />
      </View>

      {filteredListings.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>هیچ آگهی یافت نشد</Text>
        </View>
      ) : (
        <FlatList
          data={filteredListings}
          renderItem={renderListing}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: 15,
  },
  backButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    flex: 1,
    textAlign: 'center',
  },
  filterContainer: {
    padding: 15,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  searchInput: {
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  listContainer: {
    padding: 15,
  },
  listingCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    overflow: 'hidden',
  },
  listingImage: {
    width: '100%',
    height: 200,
  },
  listingInfo: {
    padding: 15,
  },
  listingTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'right',
  },
  listingPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#059669',
    marginBottom: 5,
    textAlign: 'right',
  },
  listingCity: {
    fontSize: 14,
    color: '#666',
    textAlign: 'right',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 50,
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    marginBottom: 20,
  },
});
