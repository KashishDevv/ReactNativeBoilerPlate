import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Routes } from '@/constants/routes';
import type { MeStackParamList } from '@/types/navigation';
import { MeScreen } from '@/screens/Me';
import { useStackScreenOptions } from './useStackScreenOptions';

const Stack = createNativeStackNavigator<MeStackParamList>();

export function MeStack() {
  const screenOptions = useStackScreenOptions();
  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen name={Routes.Me} component={MeScreen} />
    </Stack.Navigator>
  );
}
