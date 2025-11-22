import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  Alert,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function ListingDetailScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { listing } = route.params || {};

  if (!listing) {
    return (
      <View style={styles.container}>
        <Text>آگهی یافت نشد</Text>
      </View>
    );
  }

  const handleContact = () => {
    Alert.alert('تماس', 'این قابلیت به زودی اضافه میشود');
  };

  const handleFavorite = () => {
    Alert.alert('علاقهمندی', 'به لیست علاقهمندیها اضافه شد');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: listing.image }} style={styles.mainImage} />
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => (navigation as any).goBack()}
        >
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.favoriteButton}
          onPress={handleFavorite}
        >
          <Text style={styles.favoriteButtonText}>♡</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.contentContainer}>
        <View style={styles.headerSection}>
          <Text style={styles.title}>{listing.title}</Text>
          <Text style={styles.price}>${listing.price.toLocaleString()}</Text>
          <Text style={styles.location}>📍 {listing.city}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>توضیحات</Text>
          <Text style={styles.description}>
            این یک آگهی نمونه است. اطلاعات کامل محصول در اینجا نمایش داده میشود.
            کیفیت عالی، قیمت مناسب، تحویل سریع.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>مشخصات</Text>
          <View style={styles.specRow}>
            <Text style={styles.specLabel}>دسته‌بندی:</Text>
            <Text style={styles.specValue}>{listing.category}</Text>
          </View>
          <View style={styles.specRow}>
            <Text style={styles.specLabel}>شهر:</Text>
            <Text style={styles.specValue}>{listing.city}</Text>
          </View>
          <View style={styles.specRow}>
            <Text style={styles.specLabel}>قیمت:</Text>
            <Text style={styles.specValue}>${listing.price}</Text>
          </View>
        </View>

        <LinearGradient
          colors={['#059669', '#10b981']}
          style={styles.contactButton}
        >
          <TouchableOpacity onPress={handleContact} style={styles.contactButtonInner}>
            <Text style={styles.contactButtonText}>📞 تماس با فروشنده</Text>
          </TouchableOpacity>
        </LinearGradient>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  imageContainer: {
    position: 'relative',
  },
  mainImage: {
    width: width,
    height: 300,
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 25,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  favoriteButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 25,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  favoriteButtonText: {
    color: 'white',
    fontSize: 24,
  },
  contentContainer: {
    padding: 20,
  },
  headerSection: {
    marginBottom: 25,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'right',
  },
  price: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#059669',
    marginBottom: 8,
    textAlign: 'right',
  },
  location: {
    fontSize: 16,
    color: '#666',
    textAlign: 'right',
  },
  section: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'right',
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
    textAlign: 'right',
  },
  specRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  specLabel: {
    fontSize: 16,
    color: '#666',
  },
  specValue: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  contactButton: {
    borderRadius: 15,
    marginTop: 10,
    marginBottom: 30,
  },
  contactButtonInner: {
    padding: 18,
    alignItems: 'center',
  },
  contactButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});