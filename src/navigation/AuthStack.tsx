import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Routes } from '@/constants/routes';
import type { AuthStackParamList } from '@/types/navigation';
import { LoginScreen } from '@/screens/Login';
import { useStackScreenOptions } from './useStackScreenOptions';

const Stack = createNativeStackNavigator<AuthStackParamList>();

export function AuthStack() {
  const screenOptions = useStackScreenOptions();
  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen name={Routes.Login} component={LoginScreen} />
    </Stack.Navigator>
  );
}
