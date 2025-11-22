import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, Platform } from 'react-native';
import HomeScreen from '../screens/HomeScreen';
import MessagesScreen from '../screens/MessagesScreen';
import CreateListingScreen from '../screens/CreateListingScreen';
import ProfileScreen from '../screens/ProfileScreen';

// RTL support فقط روی موبایل
if (Platform.OS !== 'web') {
  const { I18nManager } = require('react-native');
  I18nManager.forceRTL(true);
  I18nManager.allowRTL(true);
}

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopWidth: 1,
          borderTopColor: '#e5e7eb',
        },
        tabBarLabelStyle: { fontSize: 12 },
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
        options={{
          tabBarLabel: 'خانه',
        }}
      />
      <Tab.Screen 
        name="Messages" 
        component={MessagesScreen}
        options={{
          tabBarLabel: 'پیامها',
        }}
      />
      <Tab.Screen 
        name="CreateListing" 
        component={CreateListingScreen}
        options={{
          tabBarLabel: 'ایجاد آگهی',
        }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{
          tabBarLabel: 'پروفایل',
        }}
      />
    </Tab.Navigator>
  );
}

export type TabParamList = {
  Home: undefined;
  Messages: undefined;
  CreateListing: undefined;
  Profile: undefined;
};