import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Routes } from '@/constants/routes';
import type { HomeStackParamList } from '@/types/navigation';
import { UsersScreen } from '@/screens/Users';
import { UserDetailScreen } from '@/screens/UserDetail';
import { useStackScreenOptions } from './useStackScreenOptions';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export function HomeStack() {
  const screenOptions = useStackScreenOptions();
  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen name={Routes.UsersList} component={UsersScreen} />
      <Stack.Screen name={Routes.UserDetail} component={UserDetailScreen} />
    </Stack.Navigator>
  );
}
