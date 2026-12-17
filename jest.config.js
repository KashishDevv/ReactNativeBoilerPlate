module.exports = {
  preset: '@react-native/jest-preset',
  setupFiles: ['./src/utils/jestSetup.js'],
  // Newer packages ship ESM that Jest must transform (lucide, immer via RTK).
  transformIgnorePatterns: [
    'node_modules/(?!(react-native[^/]*|@react-native[^/]*|@react-navigation|@shopify|lucide-react-native|immer|react-redux|redux[^/]*|@reduxjs|zod)/)',
  ],
  resolver: 'react-native-worklets/jest/resolver',
  moduleNameMapper: {
    // Reanimated's own mock must not run its native (UI-runtime) initializer.
    '^\\./initializers$': '<rootDir>/node_modules/react-native-reanimated/src/initializers.ts',
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  forceExit: true,
};
