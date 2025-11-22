import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import ImagePickerComponent from '../components/ImagePicker';
import LocationPicker from '../components/LocationPicker';
import { ImagePickerResult } from '../hooks/useImagePicker';

export default function CreateListingScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [selectedImage, setSelectedImage] = useState<ImagePickerResult | null>(null);
  const [selectedProvince, setSelectedProvince] = useState<any>(null);
  const [selectedDistricts, setSelectedDistricts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!title.trim()) {
      Alert.alert('خطا', 'لطفاً عنوان آگهی را وارد کنید');
      return;
    }
    if (!description.trim()) {
      Alert.alert('خطا', 'لطفاً توضیحات آگهی را وارد کنید');
      return;
    }
    if (!price.trim()) {
      Alert.alert('خطا', 'لطفاً قیمت را وارد کنید');
      return;
    }
    if (!selectedProvince || selectedDistricts.length === 0) {
      Alert.alert('خطا', 'لطفاً موقعیت جغرافیایی را انتخاب کنید');
      return;
    }
    if (!selectedImage) {
      Alert.alert('خطا', 'لطفاً حداقل یک تصویر انتخاب کنید');
      return;
    }

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      const districtNames = selectedDistricts.map(d => d.name_fa).join('، ');
      Alert.alert(
        'موفقیت',
        `آگهی "${title}" در ${selectedProvince.name_fa} - ${districtNames} ثبت شد`,
        [{ text: 'باشه', onPress: () => {
          setTitle('');
          setDescription('');
          setPrice('');
          setSelectedImage(null);
          setSelectedProvince(null);
          setSelectedDistricts([]);
        }}]
      );
    } catch (error) {
      Alert.alert('خطا', 'ثبت آگهی با مشکل مواجه شد. لطفاً دوباره تلاش کنید.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#667eea', '#764ba2']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>ایجاد آگهی جدید</Text>
        <Text style={styles.headerSubtitle}>اطلاعات آگهی خود را وارد کنید</Text>
      </LinearGradient>

      <ScrollView style={styles.formContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>اطلاعات پایه</Text>

          <TextInput
            style={styles.input}
            placeholder="عنوان آگهی (مثال: خودرو تویوتا کمری)"
            value={title}
            onChangeText={setTitle}
            textAlign="right"
            maxLength={100}
          />

          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="توضیحات کامل آگهی..."
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={6}
            textAlign="right"
            textAlignVertical="top"
            maxLength={1000}
          />

          <TextInput
            style={styles.input}
            placeholder="قیمت (تومان)"
            value={price}
            onChangeText={(text) => setPrice(text.replace(/[^0-9]/g, ''))}
            keyboardType="numeric"
            textAlign="right"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>تصاویر آگهی</Text>
          <ImagePickerComponent onImageSelected={setSelectedImage} />
          {selectedImage && (
            <Text style={styles.imageSelected}>✓ تصویر انتخاب شد</Text>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>موقعیت جغرافیایی</Text>
          <LocationPicker
            onLocationSelect={(province, districts) => {
              setSelectedProvince(province);
              setSelectedDistricts(districts);
            }}
            selectedProvince={selectedProvince}
            selectedDistricts={selectedDistricts}
          />
        </View>

        <TouchableOpacity
          style={[styles.submitButton, loading && styles.submitButtonDisabled]}
          onPress={handleSubmit}
          disabled={loading}
        >
          <Text style={styles.submitButtonText}>
            {loading ? 'در حال ثبت...' : 'ثبت آگهی'}
          </Text>
        </TouchableOpacity>

        <View style={styles.tipsContainer}>
          <Text style={styles.tipsTitle}>💡 نکات مهم:</Text>
          <Text style={styles.tipsText}>• عنوان آگهی باید جذاب و دقیق باشد</Text>
          <Text style={styles.tipsText}>• توضیحات کامل و دقیق بنویسید</Text>
          <Text style={styles.tipsText}>• قیمت واقعی را وارد کنید</Text>
          <Text style={styles.tipsText}>• تصاویر باکیفیت انتخاب کنید</Text>
        </View>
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
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'white',
    opacity: 0.9,
    textAlign: 'center',
  },
  formContainer: {
    flex: 1,
    padding: 20,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'right',
    color: '#333',
  },
  input: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
  imageSelected: {
    fontSize: 14,
    color: '#059669',
    textAlign: 'right',
    marginTop: 5,
  },
  submitButton: {
    backgroundColor: '#059669',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginVertical: 20,
    shadowColor: '#059669',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  tipsContainer: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'right',
    color: '#333',
  },
  tipsText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'right',
    marginBottom: 5,
    lineHeight: 20,
  },
});
