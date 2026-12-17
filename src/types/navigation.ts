import type { NavigatorScreenParams } from '@react-navigation/native';
import { Routes } from '@/constants/routes';

export type AuthStackParamList = {
  [Routes.Login]: undefined;
};

export type HomeStackParamList = {
  [Routes.UsersList]: undefined;
  [Routes.UserDetail]: { userId: number };
};

export type MeStackParamList = {
  [Routes.Me]: undefined;
};

export type SettingsStackParamList = {
  [Routes.Settings]: undefined;
};

export type MainTabParamList = {
  [Routes.HomeTab]: NavigatorScreenParams<HomeStackParamList>;
  [Routes.MeTab]: NavigatorScreenParams<MeStackParamList>;
  [Routes.SettingsTab]: NavigatorScreenParams<SettingsStackParamList>;
};

/** Union used by the root NavigationContainer (auth XOR tabs). */
export type RootParamList = AuthStackParamList & MainTabParamList;
