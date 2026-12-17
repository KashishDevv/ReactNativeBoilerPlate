import { Platform } from 'react-native';

/** Minimum interactive targets: 44pt iOS / 48dp Android */
export const touchTargets = {
  min: Platform.OS === 'ios' ? 44 : 48,
  comfortable: 56,
  icon: Platform.OS === 'ios' ? 44 : 48,
} as const;

export const hitSlop = {
  sm: { top: 8, bottom: 8, left: 8, right: 8 },
  md: { top: 12, bottom: 12, left: 12, right: 12 },
} as const;
