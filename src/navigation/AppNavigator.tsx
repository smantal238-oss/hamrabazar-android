import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AuthNavigator from './AuthNavigator';
import TabNavigator from './TabNavigator';
import ListingsScreen from '../screens/ListingsScreen';
import ListingDetailScreen from '../screens/ListingDetailScreen';
import SubcategoryScreen from '../screens/SubcategoryScreen';
import DistrictScreen from '../screens/DistrictScreen';
import FilterScreen from '../screens/FilterScreen';
import ProvinceImagesTestScreen from '../screens/ProvinceImagesTestScreen';
import DarichaStyleScreen from '../screens/DarichaStyleScreen';
import { useAuth } from '../hooks/useAuth';

const Stack = createStackNavigator();

function MainStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs" component={TabNavigator} />
      <Stack.Screen name="Filter" component={FilterScreen} />
      <Stack.Screen name="Subcategory" component={SubcategoryScreen} />
      <Stack.Screen name="District" component={DistrictScreen} />
      <Stack.Screen name="Listings" component={ListingsScreen} />
      <Stack.Screen name="ListingDetail" component={ListingDetailScreen} />
      <Stack.Screen name="ProvinceImagesTest" component={ProvinceImagesTestScreen} />
      <Stack.Screen name="DarichaStyle" component={DarichaStyleScreen} />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Main" component={MainStack} />
        <Stack.Screen name="Auth" component={AuthNavigator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}