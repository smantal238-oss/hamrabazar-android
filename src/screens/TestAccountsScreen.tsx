import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { authService } from '../services/auth';

export default function TestAccountsScreen() {
  const navigation = useNavigation();
  const testUsers = authService.getTestUsers();

  const handleQuickLogin = async (phone: string, password: string) => {
    try {
      const result = await authService.login({ phone, password });
      if (result.success) {
        Alert.alert('موفق', 'با موفقیت وارد شدید!');
        // Navigation will be handled by AuthContext
      } else {
        Alert.alert('خطا', result.error || 'خطا در ورود');
      }
    } catch (error) {
      Alert.alert('خطا', 'خطا در ورود');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>حسابهای تست</Text>
        <Text style={styles.subtitle}>برای تست اپلیکیشن</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>حسابهای آماده:</Text>
        
        {testUsers.map((user, index) => (
          <View key={index} style={styles.userCard}>
            <View style={styles.userInfo}>
              <Text style={styles.userName}>{user.name}</Text>
              <Text style={styles.userPhone}>📱 {user.phone}</Text>
              <Text style={styles.userEmail}>📧 {user.email}</Text>
            </View>
            <TouchableOpacity 
              style={styles.loginButton}
              onPress={() => handleQuickLogin(user.phone, index === 0 ? '123456' : 'test123')}
            >
              <Text style={styles.loginButtonText}>ورود سریع</Text>
            </TouchableOpacity>
          </View>
        ))}

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>🔑 اطلاعات ورود:</Text>
          <Text style={styles.infoText}>• احمد محمدی: 0701234567 / 123456</Text>
          <Text style={styles.infoText}>• فاطمه احمدی: 0789876543 / test123</Text>
        </View>

        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>بازگشت به ورود</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.registerButton}
          onPress={() => navigation.navigate('Register')}
        >
          <Text style={styles.registerButtonText}>ثبت نام حساب جدید</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#9333ea',
    paddingTop: 60,
    paddingBottom: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: 'white',
    opacity: 0.9,
  },
  content: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'right',
  },
  userCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    textAlign: 'right',
  },
  userPhone: {
    fontSize: 14,
    color: '#666',
    marginBottom: 3,
    textAlign: 'right',
  },
  userEmail: {
    fontSize: 14,
    color: '#666',
    textAlign: 'right',
  },
  loginButton: {
    backgroundColor: '#9333ea',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  loginButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  infoBox: {
    backgroundColor: '#e0e7ff',
    padding: 15,
    borderRadius: 10,
    marginVertical: 20,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'right',
  },
  infoText: {
    fontSize: 14,
    marginBottom: 5,
    textAlign: 'right',
    fontFamily: 'monospace',
  },
  backButton: {
    backgroundColor: '#6b7280',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    marginBottom: 10,
  },
  backButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  registerButton: {
    backgroundColor: '#059669',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
  },
  registerButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});