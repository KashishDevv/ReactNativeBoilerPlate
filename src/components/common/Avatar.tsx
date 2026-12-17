import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { CachedImage } from './CachedImage';
import { Text } from './Text';
import { useTheme } from '@/design-system';

type Props = {
  firstName?: string;
  lastName?: string;
  uri?: string | null;
  size?: 'md' | 'lg';
};

const DIAMETER = { md: 44, lg: 88 } as const;

/** Photo with an initials fallback for missing or broken images. Decorative. */
export function Avatar({ firstName = '', lastName = '', uri, size = 'md' }: Props) {
  const theme = useTheme();
  const [failedUri, setFailedUri] = useState<string>();
  const diameter = DIAMETER[size];
  const frame = {
    width: diameter,
    height: diameter,
    borderRadius: theme.radii.full,
    backgroundColor: theme.colors.surfaceMuted,
  };
  const initials =
    `${firstName.trim().charAt(0)}${lastName.trim().charAt(0)}`.toUpperCase() || '?';

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[styles.frame, frame]}
    >
      {uri && uri !== failedUri ? (
        <CachedImage
          source={{ uri }}
          style={StyleSheet.absoluteFill}
          onError={() => setFailedUri(uri)}
        />
      ) : (
        <Text
          variant={size === 'lg' ? 'h1' : 'label'}
          allowFontScaling={false}
        >
          {initials}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
});
