import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../hooks/useAuth';

export default function LoginScreen() {
  const navigation = useNavigation();
  const { login } = useAuth();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!phone.trim()) {
      Alert.alert('خطا', 'لطفا شماره تلفن را وارد کنید');
      return;
    }

    if (!password.trim()) {
      Alert.alert('خطا', 'لطفا رمز عبور را وارد کنید');
      return;
    }

    if (phone.length < 10) {
      Alert.alert('خطا', 'شماره تلفن باید حداقل ۱۰ رقم باشد');
      return;
    }

    if (password.length < 4) {
      Alert.alert('خطا', 'رمز عبور باید حداقل ۴ کاراکتر باشد');
      return;
    }

    setLoading(true);
    try {
      await login({ phone, password });
    } catch (error: any) {
      Alert.alert('خطا', error.message || 'خطا در ورود به حساب');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>همرابازار</Text>
        <Text style={styles.subtitle}>ورود به حساب کاربری</Text>
      </View>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="شماره تلفن"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          textAlign="right"
        />
        
        <TextInput
          style={styles.input}
          placeholder="رمز عبور"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          textAlign="right"
        />

        <TouchableOpacity 
          style={[styles.button, loading && styles.buttonDisabled]} 
          onPress={handleLogin}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? 'در حال ورود...' : 'ورود'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.linkButton}
          onPress={() => (navigation as any).navigate('Register')}
        >
          <Text style={styles.linkText}>حساب کاربری ندارید؟ ثبت نام کنید</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.testButton}
          onPress={() => (navigation as any).navigate('TestAccounts')}
        >
          <Text style={styles.testButtonText}>📝 حسابهای تست</Text>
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
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2196F3',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: 'white',
    opacity: 0.9,
  },
  form: {
    flex: 2,
    padding: 20,
    justifyContent: 'center',
  },
  input: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  button: {
    backgroundColor: '#2196F3',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  linkButton: {
    marginTop: 20,
    alignItems: 'center',
  },
  linkText: {
    color: '#2196F3',
    fontSize: 14,
  },
  testButton: {
    marginTop: 15,
    alignItems: 'center',
    backgroundColor: '#9333ea',
    padding: 12,
    borderRadius: 8,
  },
  testButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
});