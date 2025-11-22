import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { categories } from '../shared/schema';

export default function SubcategoryScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { categoryId } = route.params || {};
  const [selectedSubcategories, setSelectedSubcategories] = useState<string[]>([]);
  
  const category = categories.find(c => c.id === categoryId);
  
  if (!category || !category.subcategories) {
    return (
      <View style={styles.container}>
        <Text>دستهبندی یافت نشد</Text>
      </View>
    );
  }

  const toggleSubcategory = (subcategoryId: string) => {
    setSelectedSubcategories(prev =>
      prev.includes(subcategoryId)
        ? prev.filter(id => id !== subcategoryId)
        : [...prev, subcategoryId]
    );
  };

  const toggleAll = () => {
    if (selectedSubcategories.length === category.subcategories.length) {
      setSelectedSubcategories([]);
    } else {
      setSelectedSubcategories(category.subcategories.map(s => s.id));
    }
  };

  const handleApply = () => {
    if (selectedSubcategories.length === 0) return;
    (navigation as any).navigate('Listings', {
      category: categoryId,
      subcategories: selectedSubcategories
    });
  };

  const isAllSelected = selectedSubcategories.length === category.subcategories.length;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => (navigation as any).goBack()}
        >
          <Text style={styles.backButtonText}>← بازگشت</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{category.nameFA}</Text>
      </View>

      <ScrollView style={styles.content}>
        <Text style={styles.sectionTitle}>انتخاب زیردستهبندی</Text>
        
        <TouchableOpacity 
          style={styles.subcategoryItem}
          onPress={toggleAll}
        >
          <View style={[styles.checkbox, isAllSelected && styles.checkboxSelected]}>
            {isAllSelected && <Text style={styles.checkmark}>✓</Text>}
          </View>
          <Text style={styles.subcategoryText}>همه {category.nameFA}</Text>
        </TouchableOpacity>

        {category.subcategories.map((sub) => {
          const isSelected = selectedSubcategories.includes(sub.id);
          return (
            <TouchableOpacity 
              key={sub.id}
              style={styles.subcategoryItem}
              onPress={() => toggleSubcategory(sub.id)}
            >
              <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
                {isSelected && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={styles.subcategoryText}>{sub.nameFA}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={[styles.applyButton, selectedSubcategories.length === 0 && styles.applyButtonDisabled]}
          onPress={handleApply}
          disabled={selectedSubcategories.length === 0}
        >
          <Text style={styles.applyButtonText}>اعمال ({selectedSubcategories.length})</Text>
        </TouchableOpacity>
      </View>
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
  subcategoryItem: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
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
    backgroundColor: '#3b82f6',
    borderColor: '#3b82f6',
  },
  checkmark: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  subcategoryText: {
    fontSize: 16,
    color: '#1f2937',
    flex: 1,
    textAlign: 'right',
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
    borderTopColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  applyButton: {
    backgroundColor: '#3b82f6',
    borderRadius: 12,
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
