import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import LocationTestScreen from './src/screens/LocationTestScreen';

export default function DebugApp() {
  return (
    <View style={styles.container}>
      <LocationTestScreen />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});