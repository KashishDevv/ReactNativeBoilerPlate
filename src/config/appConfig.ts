import DeviceInfo from 'react-native-device-info';

export type AppEnvironment = 'development' | 'staging' | 'production';

const ENV: AppEnvironment =
  (__DEV__ ? 'development' : 'production') as AppEnvironment;

const API_URLS: Record<AppEnvironment, string> = {
  development: 'https://dummyjson.com',
  staging: 'https://dummyjson.com',
  production: 'https://dummyjson.com',
};

export const appConfig = {
  env: ENV,
  apiBaseUrl: API_URLS[ENV],
  requestTimeoutMs: 30000,
  auth: {
    accessTokenMinutes: 60,
  },
  pagination: {
    defaultPageSize: 25 as const,
    allowedPageSizes: [25, 50, 100] as const,
    maxPageSize: 100 as const,
  },
  featureFlags: {
    otaUpdates: false,
    biometrics: false,
  },
  ota: {
    channel: ENV,
    /** Stub — wire CodePush / equivalent when enabled */
    updateAvailable: false,
  },
  build: {
    version: DeviceInfo.getVersion(),
    buildNumber: DeviceInfo.getBuildNumber(),
    bundleId: DeviceInfo.getBundleId(),
    timestamp: new Date().toISOString(),
  },
} as const;

export type AppConfig = typeof appConfig;
