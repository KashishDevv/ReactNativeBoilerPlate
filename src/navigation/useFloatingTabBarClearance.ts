import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FLOATING_TAB_BAR } from './floatingTabMetrics';

/**
 * Bottom padding for scrollable tab-root screens so the last row
 * clears the absolute floating pill (bar height + gap + inset + content gap).
 */
export function useFloatingTabBarClearance(): number {
  const insets = useSafeAreaInsets();
  return (
    FLOATING_TAB_BAR.height +
    FLOATING_TAB_BAR.gap +
    Math.max(insets.bottom, 0) +
    FLOATING_TAB_BAR.contentGap
  );
}
