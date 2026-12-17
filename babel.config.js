module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./'],
        extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
        alias: {
          '@': './src',
        },
      },
    ],
    // Required for Zod v4 (`export * as …`) under Metro.
    '@babel/plugin-transform-export-namespace-from',
    // Must be listed last (required by react-native-reanimated / worklets).
    'react-native-worklets/plugin',
  ],
};
