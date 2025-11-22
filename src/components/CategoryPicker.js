import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, FlatList, TextInput, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { categories } from '../shared/schema';

const CategoryPicker = ({ onCategorySelect, selectedCategory, selectedSubcategories = [] }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [step, setStep] = useState('category');
  const [tempCategory, setTempCategory] = useState(null);
  const [selectedSubcategoryIds, setSelectedSubcategoryIds] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const handleCategorySelect = (category) => {
    if (!category || !category.id) {
      Alert.alert('خطا', 'اطلاعات دستهبندی نامعتبر است');
      return;
    }
    setTempCategory(category);
    if (category.subcategories && category.subcategories.length > 0) {
      setStep('subcategory');
      setSelectedSubcategoryIds([]);
    } else {
      onCategorySelect(category, []);
      setModalVisible(false);
      setStep('category');
    }
    setSearchQuery('');
  };

  const toggleSubcategorySelect = (subcategoryId) => {
    setSelectedSubcategoryIds(prev =>
      prev.includes(subcategoryId)
        ? prev.filter(id => id !== subcategoryId)
        : [...prev, subcategoryId]
    );
  };

  const toggleAllSubcategories = () => {
    if (selectedSubcategoryIds.length === tempCategory.subcategories.length) {
      setSelectedSubcategoryIds([]);
    } else {
      setSelectedSubcategoryIds(tempCategory.subcategories.map(s => s.id));
    }
  };

  const handleApply = () => {
    if (selectedSubcategoryIds.length === 0) {
      Alert.alert('خطا', 'حداقل یک زیردستهبندی را انتخاب کنید');
      return;
    }
    const selectedSubs = tempCategory.subcategories.filter(s => selectedSubcategoryIds.includes(s.id));
    onCategorySelect(tempCategory, selectedSubs);
    setModalVisible(false);
    setStep('category');
    setSearchQuery('');
  };

  const filteredCategories = searchQuery
    ? categories.filter(c => c.nameFA.includes(searchQuery))
    : categories;

  const filteredSubcategories = searchQuery
    ? tempCategory.subcategories.filter(s => s.nameFA.includes(searchQuery))
    : tempCategory.subcategories;

  const renderCategoryItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.listItem}
      onPress={() => handleCategorySelect(item)}
    >
      <Text style={styles.itemIcon}>{item.icon}</Text>
      <Text style={styles.itemText}>{item.nameFA}</Text>
    </TouchableOpacity>
  );

  const renderSubcategoryItem = ({ item }) => {
    const isSelected = selectedSubcategoryIds.includes(item.id);
    return (
      <TouchableOpacity 
        style={styles.listItem}
        onPress={() => toggleSubcategorySelect(item.id)}
      >
        <View style={styles.subcategoryRow}>
          <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
            {isSelected && <Text style={styles.checkmark}>✓</Text>}
          </View>
          <Text style={styles.itemText}>{item.nameFA}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  const isAllSelected = selectedSubcategoryIds.length === tempCategory?.subcategories?.length;
  const displayText = selectedCategory 
    ? `${selectedCategory.nameFA} (${selectedSubcategories.length})`
    : 'انتخاب دستهبندی';

  return (
    <View>
      <TouchableOpacity 
        style={styles.button}
        onPress={() => setModalVisible(true)}
      >
        <Ionicons name="list-outline" size={20} color="white" />
        <Text style={styles.buttonText}>انتخاب دستهبندی</Text>
      </TouchableOpacity>

      {selectedCategory && selectedSubcategories.length > 0 && (
        <Text style={styles.selectedText}>
          ✓ {selectedCategory.nameFA} - {selectedSubcategories.length} زیردستهبندی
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
                if (step === 'subcategory') {
                  setStep('category');
                  setSearchQuery('');
                } else {
                  setModalVisible(false);
                }
              }}
            >
              <Ionicons name="arrow-back" size={24} color="#007AFF" />
            </TouchableOpacity>
            
            <Text style={styles.modalTitle}>
              {step === 'category' ? 'انتخاب دستهبندی' : 'انتخاب زیردستهبندی'}
            </Text>
            
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text style={styles.cancelButton}>لغو</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.searchContainer}>
            <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder={step === 'category' ? 'جستجوی دستهبندی...' : 'جستجوی زیردستهبندی...'}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          {step === 'subcategory' && (
            <TouchableOpacity 
              style={styles.selectAllItem}
              onPress={toggleAllSubcategories}
            >
              <View style={[styles.checkbox, isAllSelected && styles.checkboxSelected]}>
                {isAllSelected && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={styles.selectAllText}>همه {tempCategory?.nameFA}</Text>
            </TouchableOpacity>
          )}

          <FlatList
            data={step === 'category' ? filteredCategories : filteredSubcategories}
            renderItem={step === 'category' ? renderCategoryItem : renderSubcategoryItem}
            keyExtractor={(item) => item.id.toString()}
            style={styles.list}
          />

          {step === 'subcategory' && (
            <View style={styles.footer}>
              <TouchableOpacity 
                style={[styles.applyButton, selectedSubcategoryIds.length === 0 && styles.applyButtonDisabled]}
                onPress={handleApply}
                disabled={selectedSubcategoryIds.length === 0}
              >
                <Text style={styles.applyButtonText}>اعمال ({selectedSubcategoryIds.length})</Text>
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
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectAllItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 2,
    borderBottomColor: '#e9ecef',
    backgroundColor: '#f8f9fa',
  },
  subcategoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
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
  itemIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  itemText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    flex: 1,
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

export default CategoryPicker;
