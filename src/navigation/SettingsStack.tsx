import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Routes } from '@/constants/routes';
import type { SettingsStackParamList } from '@/types/navigation';
import { SettingsScreen } from '@/screens/Settings';
import { useStackScreenOptions } from './useStackScreenOptions';

const Stack = createNativeStackNavigator<SettingsStackParamList>();

export function SettingsStack() {
  const screenOptions = useStackScreenOptions();
  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen name={Routes.Settings} component={SettingsScreen} />
    </Stack.Navigator>
  );
}
