import React, { useEffect } from 'react';
import { AccessibilityInfo, Pressable, StyleSheet } from 'react-native';
import Animated, { FadeInUp, FadeOutUp } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from './Text';
import { Icons } from '@/components/icons';
import { useTheme } from '@/design-system';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { clearToast } from '@/features/ui/uiSlice';

const VISIBLE_MS = 4000;

/** Shown at the top so it never covers the tab bar or a pinned CTA. */
export function Toast() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  const toast = useAppSelector(s => s.ui.toast);

  useEffect(() => {
    if (!toast) {
      return;
    }
    AccessibilityInfo.announceForAccessibility(toast.message);
    const timer = setTimeout(() => dispatch(clearToast(toast.id)), VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [toast, dispatch]);

  if (!toast) {
    return null;
  }

  const ToneIcon =
    toast.tone === 'error'
      ? Icons.AlertTriangle
      : toast.tone === 'success'
        ? Icons.CircleCheck
        : null;

  return (
    <Animated.View
      key={toast.id}
      entering={FadeInUp.duration(theme.motion.duration.normal)}
      exiting={FadeOutUp.duration(theme.motion.duration.fast)}
      style={[
        styles.anchor,
        {
          top: insets.top + theme.spacing.sm,
          zIndex: theme.zIndex.toast,
        },
      ]}
    >
      <Pressable
        onPress={() => dispatch(clearToast(toast.id))}
        style={[
          styles.toast,
          {
            backgroundColor: theme.colors.primary,
            borderRadius: theme.radii.lg,
            paddingHorizontal: theme.spacing.lg,
            paddingVertical: theme.spacing.md,
            gap: theme.spacing.sm,
            ...theme.elevation.lg,
          },
        ]}
      >
        {ToneIcon ? <ToneIcon size={18} color={theme.colors.textInverse} /> : null}
        <Text color="textInverse" variant="bodyStrong" style={styles.message}>
          {toast.message}
        </Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  anchor: {
    position: 'absolute',
    alignSelf: 'center',
    maxWidth: '92%',
  },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  message: {
    flexShrink: 1,
  },
});
