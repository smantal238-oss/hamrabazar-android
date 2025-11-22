import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../hooks/useAuth';

export default function RegisterScreen() {
  const navigation = useNavigation();
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!name || !phone || !password || !confirmPassword) {
      Alert.alert('خطا', 'لطفا فیلدهای ضروری را پر کنید');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('خطا', 'رمز عبور و تکرار آن یکسان نیست');
      return;
    }

    setLoading(true);
    try {
      await register({ name, phone, password, email });
    } catch (error) {
      Alert.alert('خطا', error.message || 'خطا در ثبت نام');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>ثبت نام</Text>
        <Text style={styles.subtitle}>حساب کاربری جدید بسازید</Text>
      </View>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="نام و نام خانوادگی *"
          value={name}
          onChangeText={setName}
          textAlign="right"
        />
        
        <TextInput
          style={styles.input}
          placeholder="شماره تلفن *"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          textAlign="right"
        />
        
        <TextInput
          style={styles.input}
          placeholder="ایمیل (اختیاری)"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          textAlign="right"
        />
        
        <TextInput
          style={styles.input}
          placeholder="رمز عبور *"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          textAlign="right"
        />
        
        <TextInput
          style={styles.input}
          placeholder="تکرار رمز عبور *"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
          textAlign="right"
        />

        <TouchableOpacity 
          style={[styles.button, loading && styles.buttonDisabled]} 
          onPress={handleRegister}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? 'در حال ثبت نام...' : 'ثبت نام'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.linkButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.linkText}>حساب کاربری دارید؟ ورود</Text>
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
    paddingTop: 60,
    paddingBottom: 30,
    alignItems: 'center',
    backgroundColor: '#4CAF50',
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
  form: {
    padding: 20,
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
    backgroundColor: '#4CAF50',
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
    color: '#4CAF50',
    fontSize: 14,
  },
});