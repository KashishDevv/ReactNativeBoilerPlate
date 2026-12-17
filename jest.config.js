module.exports = {
  preset: '@react-native/jest-preset',
  setupFiles: ['./src/utils/jestSetup.js'],
  // Newer packages ship ESM that Jest must transform (lucide, immer via RTK).
  transformIgnorePatterns: [
    'node_modules/(?!(react-native|@react-native|@react-native-async-storage|@react-navigation|lucide-react-native|immer|redux|@reduxjs)/)',
  ],
};
