import React, { useMemo } from 'react';
import {
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaScreen } from './SafeAreaScreen';
import { AmbientBackground } from '@/components/common';
import { useTheme } from '@/design-system';

type Props = {
  children: React.ReactNode;
  /** Pinned thumb-zone actions (e.g. Sign in CTA). */
  footer?: React.ReactNode;
};

/** Keeps the form readable on tablets. */
const FORM_MAX_WIDTH = 480;

/**
 * Editorial auth layout — scrollable brand + form, fixed footer CTA,
 * ambient field, keyboard-safe.
 */
export function AuthShell({ children, footer }: Props) {
  const theme = useTheme();
  const scrollContent = useMemo(
    () => [
      styles.scrollContent,
      {
        paddingHorizontal: theme.spacing.xl,
        paddingTop: theme.spacing.xxl,
        paddingBottom: theme.spacing.xl,
        gap: theme.spacing.xxl,
      },
    ],
    [theme],
  );
  const footerStyle = useMemo(
    () => [
      styles.footer,
      {
        paddingHorizontal: theme.spacing.xl,
        paddingTop: theme.spacing.md,
        paddingBottom: theme.spacing.lg,
        gap: theme.spacing.md,
      },
    ],
    [theme],
  );

  return (
    <SafeAreaScreen edges={['top', 'bottom', 'left', 'right']}>
      <AmbientBackground intensity="full" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior="padding"
      >
        <ScrollView
          style={styles.flex}
          contentContainerStyle={scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
        {footer ? <View style={footerStyle}>{footer}</View> : null}
      </KeyboardAvoidingView>
    </SafeAreaScreen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'flex-end',
    width: '100%',
    maxWidth: FORM_MAX_WIDTH,
    alignSelf: 'center',
  },
  footer: {
    width: '100%',
    maxWidth: FORM_MAX_WIDTH,
    alignSelf: 'center',
  },
});
