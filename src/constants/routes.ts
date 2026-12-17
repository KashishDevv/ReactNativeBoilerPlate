export const Routes = {
  // Auth
  Login: 'Login',
  // Tabs
  MainTabs: 'MainTabs',
  HomeTab: 'HomeTab',
  MeTab: 'MeTab',
  SettingsTab: 'SettingsTab',
  // Stacks inside tabs
  UsersList: 'UsersList',
  UserDetail: 'UserDetail',
  Me: 'Me',
  Settings: 'Settings',
} as const;

export type RouteName = (typeof Routes)[keyof typeof Routes];
