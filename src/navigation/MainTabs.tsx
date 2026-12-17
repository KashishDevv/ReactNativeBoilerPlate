import React from 'react';
import {
  createBottomTabNavigator,
  type BottomTabBarProps,
} from '@react-navigation/bottom-tabs';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import { Routes } from '@/constants/routes';
import { strings } from '@/constants/strings';
import type { MainTabParamList } from '@/types/navigation';
import { HomeStack } from './HomeStack';
import { MeStack } from './MeStack';
import { SettingsStack } from './SettingsStack';
import { FloatingTabBar } from './FloatingTabBar';
import { Icons } from '@/components/icons';
import { useTheme } from '@/design-system';

const Tab = createBottomTabNavigator<MainTabParamList>();

type TabIconProps = {
  color: string;
  size: number;
  focused: boolean;
};

function PeopleTabIcon({ color, size, focused }: TabIconProps) {
  return (
    <Icons.Users
      color={color}
      size={size}
      fill={focused ? color : 'transparent'}
      strokeWidth={focused ? 2.25 : 1.75}
    />
  );
}

function MeTabIcon({ color, size, focused }: TabIconProps) {
  return (
    <Icons.User
      color={color}
      size={size}
      fill={focused ? color : 'transparent'}
      strokeWidth={focused ? 2.25 : 1.75}
    />
  );
}

function MoreTabIcon({ color, size, focused }: TabIconProps) {
  return (
    <Icons.MoreHorizontal
      color={color}
      size={size}
      strokeWidth={focused ? 2.25 : 1.75}
    />
  );
}

function renderTabBar(props: BottomTabBarProps) {
  return <FloatingTabBar {...props} />;
}

export function MainTabs() {
  const theme = useTheme();

  return (
    <Tab.Navigator
      tabBar={renderTabBar}
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.tabActive,
        tabBarInactiveTintColor: theme.colors.tabInactive,
      }}
    >
      <Tab.Screen
        name={Routes.HomeTab}
        component={HomeStack}
        options={({ route }) => {
          const focused =
            getFocusedRouteNameFromRoute(route) ?? Routes.UsersList;
          const hide = focused === Routes.UserDetail;
          return {
            title: strings.tabs.people,
            tabBarIcon: PeopleTabIcon,
            tabBarStyle: hide ? { display: 'none' } : undefined,
          };
        }}
      />
      <Tab.Screen
        name={Routes.MeTab}
        component={MeStack}
        options={{
          title: strings.tabs.me,
          tabBarIcon: MeTabIcon,
        }}
      />
      <Tab.Screen
        name={Routes.SettingsTab}
        component={SettingsStack}
        options={{
          title: strings.tabs.more,
          tabBarIcon: MoreTabIcon,
        }}
      />
    </Tab.Navigator>
  );
}
